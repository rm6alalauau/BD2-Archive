import { computed, ref, watch } from "vue";
import { copyText } from "@/utils/clipboard";
import { isExpired, isLongExpired } from "@/utils/redeemDate";
import { getApiUrl } from "@/plugins/index.js";
import { useAppStore } from "@/stores/app";
import { useSettingsStore } from "@/stores/settings";

export function useRedeemCodes(currentNickname, t) {
    const appStore = useAppStore();
    const settingsStore = useSettingsStore();

    const loading = computed(() => {
        const { loading, error, fetchedAt } = appStore.status.redeem;
        return loading || (!fetchedAt && !error);
    });
    const loadError = computed(() => appStore.status.redeem.error);
    const redeemCodes = ref([]);
    const claimCount = ref(0);
    const redeemAnimation = ref(null);

    // 獲取本地化的獎勵文字
    const getLocalizedReward = (reward) => {
        if (!reward) return null;

        // 如果 reward 是字串，直接返回（舊格式相容）
        if (typeof reward === 'string') {
            return reward;
        }

        // 如果 reward 是物件，根據當前語言選擇對應文字
        if (typeof reward === 'object' && reward !== null) {
            const currentLanguage = settingsStore.selectedLanguage;
            return reward[currentLanguage] || reward['zh-Hant-TW'] || reward['en'] || Object.values(reward)[0];
        }

        return null;
    };

    // 把一個碼記成這個暱稱兌換過了
    const rememberClaimed = (nickname, code) => {
        const key = `claimedCodes_${nickname}`;
        const codes = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
        codes.add(code);
        localStorage.setItem(key, JSON.stringify([...codes]));
    };

    const loadClaimedStatus = () => {
        if (!currentNickname.value) return;
        try {
            const claimedCodesStr = localStorage.getItem(
                `claimedCodes_${currentNickname.value}`
            );
            const claimedCodes = claimedCodesStr ? JSON.parse(claimedCodesStr) : [];

            redeemCodes.value.forEach((coupon) => {
                coupon.claimed = claimedCodes.includes(coupon.code);
            });
        } catch (error) {
            console.error("載入兌換狀態失敗:", error);
        }
    };

    // 從 store 的資料整理出要顯示的清單
    const buildList = () => {
        redeemCodes.value = appStore.redeemCodes
            .filter((item) => item.code && !isLongExpired(item))
            .map((item) => ({
                code: item.code,
                reward: item.reward, // 保留原始的多語系物件
                description: getLocalizedReward(item.reward),
                status: item.status,
                expiry_date: item.expiry_date || null,
                image_url: item.image_url || null,
                claimed: false,
                claiming: false,
                statusMessage: null,
                errorMessage: null,
                messageType: null,
            }))
            // 剛過期的排到最後面
            .sort((a, b) => isExpired(a) - isExpired(b));
        loadClaimedStatus();
    };

    const reloadRedeemCodes = () => appStore.fetchRedeemCodes(true);

    // API 客戶端方法 - iOS Safari 兼容版本
    const claimCoupon = async (userId = "", code = "") => {
        const maxRetries = 3;
        const baseDelay = 1000;
        let lastError;
        const apiEndpoint = getApiUrl("https://api.thebd2pulse.com/redeem/coupon");
        const appId = "bd2-live";

        // 檢測 iOS 設備
        const isIOSDevice =
            /iPad|iPhone|iPod/.test(navigator.userAgent) ||
            (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                // 使用最簡單的請求配置避免觸發 OPTIONS 預檢
                const requestBody = JSON.stringify({
                    appId,
                    userId,
                    code,
                });

                // 設置較短的超時時間
                const timeoutMs = isIOSDevice ? 8000 : 15000;
                const controller = new AbortController();
                const timeoutId = setTimeout(() => {
                    controller.abort();
                }, timeoutMs);

                // iOS Safari 優化：使用最小化的 CORS 配置
                const response = await fetch(apiEndpoint, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: requestBody,
                    signal: controller.signal,
                    mode: "cors",
                    cache: "no-cache",
                    credentials: "omit", // 重要：iOS Safari 對 credentials 敏感
                });

                clearTimeout(timeoutId);

                if (response.ok) {
                    return await response.json();
                }

                // 處理 API 錯誤回應
                let errorData;
                try {
                    errorData = await response.json();
                } catch {
                    errorData = {
                        message: `HTTP ${response.status}: ${response.statusText}`,
                        errorCode: `HTTP_${response.status}`,
                    };
                }

                // 5xx 錯誤值得重試
                if (response.status >= 500 && attempt < maxRetries) {
                    throw new Error(`伺服器錯誤 ${response.status}，將重試...`);
                }

                // 429 錯誤值得重試
                if (response.status === 429 && attempt < maxRetries) {
                    throw new Error(`請求過於頻繁，將重試...`);
                }

                // 其他 4xx 錯誤不重試
                if (response.status >= 400) {
                    throw errorData;
                }

                throw errorData;
            } catch (error) {
                lastError = error;

                // 最後一次嘗試失敗
                if (attempt === maxRetries) {
                    throw error;
                }

                // 判斷是否值得重試
                // API 回的錯誤可能只有 errorCode、沒有 message
                const message = error.message || "";
                const isRetryableError =
                    error.name === "AbortError" || // 超時
                    message.includes("Failed to fetch") || // 網路問題
                    message.includes("NetworkError") || // 網路問題
                    message.includes("伺服器錯誤") || // 5xx 錯誤
                    message.includes("請求過於頻繁") || // 429 錯誤
                    message.includes("Load failed"); // 載入失敗

                if (!isRetryableError) {
                    throw error;
                }

                // 計算重試延遲
                const delay = baseDelay * Math.pow(2, attempt - 1);
                await new Promise((resolve) => setTimeout(resolve, delay));
            }
        }

        throw lastError;
    };

    // 獲取官方兌換頁面的語言參數
    const getOfficialPageLangParam = () => {
        const currentLanguage = settingsStore.selectedLanguage;

        // 語言映射表：應用語言 -> 官方頁面語言參數
        const langMapping = {
            'zh-Hant-TW': 'zh-TW',  // 繁體中文
            'zh-Hans-CN': 'zh-CN',  // 簡體中文
            'en': 'en-US',          // 英文
            'ja-JP': 'ja-JP',       // 日文
            'ko-KR': 'ko-KR'        // 韓文
        };

        // 返回對應的語言參數，如果沒有匹配則默認使用繁體中文
        return langMapping[currentLanguage] || 'zh-TW';
    };

    // 開啟官方兌換頁面並複製兌換碼
    const openOfficialRedeemPage = async (code) => {
        try {
            // 顯示兌換動畫（點擊時立即觸發）
            showRedeemAnimation();

            // 複製兌換碼到剪貼板
            await copyText(code);

            // 根據當前語言設置獲取對應的語言參數
            const langParam = getOfficialPageLangParam();

            // 構建官方兌換頁面URL
            const officialUrl = `https://redeem.bd2.pmang.cloud/bd2/index.html?lang=${langParam}&userId=${encodeURIComponent(currentNickname.value)}`;

            // 在新分頁開啟官方兌換頁面
            window.open(officialUrl, '_blank');

            // 標記為已兌換並保存到 localStorage（等同於點擊兌換按鈕的操作）
            markCouponAsClaimed(code);
        } catch (error) {
            console.error('開啟官方兌換頁面時發生錯誤:', error);
        }
    };

    // 顯示兌換動畫
    const showRedeemAnimation = (buttonElement = null, profileCardRef = null) => {
        if (settingsStore.activeEasterEggMode !== 'walker_mode') {
            return;
        }

        claimCount.value += 1;
        const gifPath = claimCount.value % 2 === 1
            ? '/yuri/effects/redeem1.gif'
            : '/yuri/effects/redeem2.gif';

        let position = { x: '50%', y: '50%' }; // 預設位置為卡片中央

        if (buttonElement && profileCardRef) {
            try {
                // 計算按鈕相對於 Profile 卡片的位置
                const cardRect = profileCardRef.$el.getBoundingClientRect();
                const buttonRect = buttonElement.getBoundingClientRect();

                const relativeX = (buttonRect.left + buttonRect.width / 2) - cardRect.left;
                const relativeY = (buttonRect.top + buttonRect.height / 2) - cardRect.top;

                position = {
                    x: `${relativeX}px`,
                    y: `${relativeY - 80}px`, // 在按鈕中心點上方 80px
                };
            } catch (error) {
                console.warn('無法獲取按鈕相對位置，使用卡片中央作為預設', error);
            }
        }

        redeemAnimation.value = {
            id: Date.now(),
            src: gifPath,
            show: true,
            position: position
        };

        setTimeout(() => {
            if (redeemAnimation.value) {
                redeemAnimation.value.show = false;
                setTimeout(() => {
                    redeemAnimation.value = null;
                }, 300);
            }
        }, 2500);
    };

    // 回傳失敗原因的代碼（成功時是 null），給一鍵兌換判斷要不要繼續
    const executeClaim = async (coupon, index, event, profileCardRef) => {
        if (coupon.claimed || coupon.claiming) return null;

        // 等回應的時候清單可能重整、暱稱可能換人，所以先記住這次是誰、兌換哪一個
        const nickname = currentNickname.value;
        const item = redeemCodes.value[index];

        // 顯示兌換動畫（點擊時立即觸發）
        const buttonElement = event?.target;
        showRedeemAnimation(buttonElement, profileCardRef);

        // 設置兌換中狀態
        item.claiming = true;
        item.errorMessage = null;
        item.statusMessage = null;
        item.messageType = null;

        try {
            // 使用真正的 API 客戶端執行兌換
            const result = await claimCoupon(nickname, coupon.code);

            // 檢查是否成功
            if (result.success === true) {
                // 兌換成功
                item.claimed = true;
                item.claiming = false;
                item.errorMessage = null;
                item.statusMessage = t.value(
                    "profile.errors.claimSuccess"
                );
                item.messageType = "success";

                // 保存兌換狀態到 localStorage
                rememberClaimed(nickname, coupon.code);
                return null;
            } else {
                // 如果 success 不是 true，當作錯誤處理
                throw result;
            }
        } catch (error) {
            console.error("兌換錯誤:", error);

            // 重置兌換狀態
            item.claiming = false;

            // 根據錯誤類型處理
            if (error.errorCode === "AlreadyUsed") {
                // 已經使用過的兌換碼，標記為已兌換
                item.claimed = true;
                item.errorMessage = null;
                item.statusMessage = t.value(
                    "profile.errors.alreadyUsed"
                );
                item.messageType = "warning";
                rememberClaimed(nickname, coupon.code);
            } else if (error.errorCode === "InvalidCode") {
                // 無效的兌換碼
                item.errorMessage = t.value(
                    "profile.errors.invalidCoupon"
                );
                item.statusMessage = null;
                item.messageType = "error";
            } else if (error.errorCode === "IncorrectUser") {
                // 暱稱驗證失敗
                item.errorMessage = t.value(
                    "profile.errors.nicknameValidationFailed"
                );
                item.statusMessage = null;
                item.messageType = "error";
            } else if (error.errorCode === "ExpiredCode") {
                // 兌換碼已到期
                item.errorMessage = t.value(
                    "profile.errors.couponExpired"
                );
                item.statusMessage = null;
                item.messageType = "error";
            } else {
                // 其他錯誤
                if (error.name === "AbortError") {
                    item.errorMessage = t.value(
                        "profile.errors.requestTimeout"
                    );
                } else if (error.message && error.message.includes("Failed to fetch")) {
                    item.errorMessage = t.value(
                        "profile.errors.networkConnection"
                    );
                } else if (error.message && error.message.includes("NetworkError")) {
                    item.errorMessage = t.value(
                        "profile.errors.networkError"
                    );
                } else {
                    item.errorMessage = t.value(
                        "profile.errors.claimFailed"
                    );
                }
                item.messageType = "error";
                item.statusMessage = null;
            }
            return error.errorCode || "Unknown";
        }
    };

    const markCouponAsClaimed = (code) => {
        const coupon = redeemCodes.value.find((item) => item.code === code);
        if (coupon) {
            coupon.claimed = true;
            coupon.statusMessage = t.value("profile.errors.claimSuccess");
            coupon.messageType = "success";
            coupon.errorMessage = null;
        }
        rememberClaimed(currentNickname.value, code);
    };

    const isClaimingAll = ref(false);

    const claimAllCoupons = async (profileCardRef) => {
        if (isClaimingAll.value) return;
        isClaimingAll.value = true;
        
        const nickname = currentNickname.value;
        const codes = redeemCodes.value
            .filter((coupon) => !coupon.claimed && !coupon.claiming && !isExpired(coupon))
            .map((coupon) => coupon.code);

        for (const code of codes) {
            // 兌換途中換了暱稱就停下來，不要把剩下的碼兌到別的暱稱
            if (currentNickname.value !== nickname) break;

            const index = redeemCodes.value.findIndex((coupon) => coupon.code === code);
            if (index === -1 || redeemCodes.value[index].claimed) continue;

            const errorCode = await executeClaim(redeemCodes.value[index], index, null, profileCardRef);
            // 暱稱錯了，後面每一個都會失敗，不用再送
            if (errorCode === "IncorrectUser") break;

            // 延遲以避免請求過於頻繁
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        isClaimingAll.value = false;
    };

    const executeManualClaim = async (code, profileCardRef) => {
        if (!code) return { success: false, error: t.value('profile.manualClaimEmpty') || '請輸入兌換碼' };
        
        code = code.trim().toUpperCase();
        const nickname = currentNickname.value;

        // 檢查是否已在列表且已兌換；清單上有的就用清單的大小寫（例如 Waiting4legend）
        const existing = redeemCodes.value.find(c => c.code.toUpperCase() === code);
        if (existing) code = existing.code;
        if (existing?.claimed) {
            return { success: false, error: t.value("profile.errors.alreadyUsed") || '此兌換碼已兌換' };
        }

        try {
            const result = await claimCoupon(nickname, code);
            
            if (result.success === true) {
                if (existing) {
                    existing.claimed = true;
                    existing.statusMessage = t.value("profile.errors.claimSuccess");
                    existing.messageType = "success";
                } else {
                    redeemCodes.value.unshift({
                        code: code,
                        reward: null,
                        description: t.value('profile.manualClaim'),
                        status: 'available',
                        claimed: true,
                        claiming: false,
                        statusMessage: t.value("profile.errors.claimSuccess"),
                        messageType: "success"
                    });
                }
                
                showRedeemAnimation(null, profileCardRef);
                rememberClaimed(nickname, code);
                
                return { success: true };
            } else {
                throw result;
            }
        } catch (error) {
            console.error("手動兌換錯誤:", error);
            let errorMsg = t.value("profile.errors.claimFailed") || "兌換失敗";
            if (error.errorCode === "AlreadyUsed") {
                 errorMsg = t.value("profile.errors.alreadyUsed") || "已兌換過此代碼";
                 if (existing) {
                     existing.claimed = true;
                 } else {
                     redeemCodes.value.unshift({
                        code: code,
                        reward: null,
                        description: t.value('profile.manualClaim'),
                        status: 'available',
                        claimed: true,
                        claiming: false,
                        statusMessage: errorMsg,
                        messageType: "warning"
                    });
                 }
                 rememberClaimed(nickname, code);
            } else if (error.errorCode === "InvalidCode") {
                 errorMsg = t.value("profile.errors.invalidCoupon") || "無效的兌換碼";
            } else if (error.errorCode === "ExpiredCode") {
                 errorMsg = t.value("profile.errors.couponExpired") || "兌換碼已過期";
            } else if (error.errorCode === "IncorrectUser") {
                 errorMsg = t.value("profile.errors.nicknameValidationFailed") || "暱稱驗證失敗";
            }
            return { success: false, error: errorMsg };
        }
    };

    // 資料更新或換暱稱時重新整理清單（沒有暱稱也照樣列出來）
    watch([() => appStore.redeemCodes, currentNickname], buildList, { immediate: true });

    return {
        loading,
        loadError,
        redeemCodes,
        redeemAnimation,
        reloadRedeemCodes,
        executeClaim,
        markCouponAsClaimed,
        showRedeemAnimation,
        getLocalizedReward,
        openOfficialRedeemPage,
        isClaimingAll,
        claimAllCoupons,
        executeManualClaim
    };
}
