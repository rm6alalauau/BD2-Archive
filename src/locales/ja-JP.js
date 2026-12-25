// Japanese language resources
export default {
  // 找不到頁面
  notFound: {
    title: 'ページが見つかりません'
  },

  // サービス告知
  serviceAnnouncement: {
    title: 'サービス告知',
    content: '開発者の都合により、12 月 18 日から 12 月 25 日の間は、サイトの一部リアルタイムコンテンツ（例：交換コード）の更新が遅れる場合があります。ご不便をおかけしますが、何卒ご理解ください。'
  },
  serviceAnnouncement2026Spring: {
    title: 'サービス告知',
    content: '開発者の個人的なスケジュールの都合により、4月17日から4月27日までの間、ウェブサイトの一部コンテンツ（クーポンコードやイベントタイムラインなど）の更新が遅れる場合があります。ご不便をおかけして申し訳ありません。'
  },

  // Navigation
  nav: {
    home: 'ホーム',
    settings: '設定',
    feedback: 'フィードバック',
    feedbackTracker: 'フィードバック追跡',
    about: '情報',
    switchLanguage: '言語切り替え',
    languageSelection: '言語選択',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる'
  },

  // Profile/Coupon page
  profile: {
    title: 'クーポンコード',
    nickname: 'ゲームニックネーム',
    nicknameRequired: 'ニックネームを入力してください',
    nicknamePlaceholder: 'ゲームニックネーム',
    nicknameInputPlaceholder: 'ゲームニックネームを入力してください',
    nicknameToClaim: 'ゲームニックネームを入力して引き換え',
    noCodes: '利用可能なコードはありません',
    loadingTitle: 'クーポンコード読み込み中...',
    retryLoadingTitle: 'クーポンコード再読み込み中...',
    retryButton: '再読み込み',
    processing: '処理中...',
    expiryDate: '期限',
    claimAll: '一括引き換え',
    manualClaim: '手動入力',
    manualClaimLabel: 'クーポンコード',
    manualClaimEmpty: 'クーポンコードを入力してください',

    // User profile
    userProfile: {
      clickAvatarToChange: 'アバターをクリックして変更 • ニックネームをクリックして切り替え',
      clickNicknameToSwitch: 'ニックネームをクリックして切り替え',
      switchNickname: '切り替え',
      reenterNickname: 'ニックネーム再入力',
      selectAvatar: 'アバター選択',
      confirmSelection: '選択確認'
    },

    // API status
    apiStatus: {
      loading: 'API読み込み中...',
      reloading: '再読み込み中...',
      normal: 'API接続正常',
      error: 'API接続エラー',
      retry: '再試行',
      techDetails: '技術詳細'
    },

    // Loading states
    loading: {
      waitingApi: 'API読み込み待機中',
      processingData: 'クーポンコードデータ処理中',
      updatingList: 'クーポンコードリスト更新中',
      retryingData: '最新データ再取得中'
    },

    // Status
    status: {
      limited: '期間限定',
      available: '現在利用可能',
      active: '有効',
      permanent: '永続',
      expired: '期限切れ',
      unknown: '不明'
    },

    // Action buttons
    actions: {
      copy: 'コピー',
      copied: 'コピーしました',
      visitOfficial: '公式サイトへ',
      retry: '再試行',
      clear: 'クリア',
      confirm: '確認',
      cancel: 'キャンセル',
      reload: '再読み込み',
      reloadCoupons: 'クーポンコード再読み込み',
      claim: '引き換え',
      claimed: '引き換え済み'
    },

    // クーポンリンク
    couponLink: {
      tooltip: 'クリックして公式引き換えページを開き、クーポンコードをコピー: {code}'
    },

    // Error messages
    errors: {
      loadFailed: '読み込み失敗',
      networkError: 'ネットワーク接続エラー',
      apiError: 'APIエラー',
      unknownError: '不明なエラー',
      nicknameValidationFailed: 'ニックネーム検証に失敗しました。ニックネームが正しいかご確認ください',
      couponExpired: 'クーポンコードが期限切れです',
      invalidCoupon: '無効なクーポンコード',
      alreadyUsed: 'このアカウントでは、このコードは既に受け取り済みです',
      claimSuccess: '引き換え成功',
      claimFailed: '引き換えに失敗しました。ページを更新してもう一度お試しください',
      requestTimeout: 'リクエストタイムアウト、再試行してください',
      networkConnection: 'ネットワーク接続に問題があります。ネットワークを確認して再試行してください',
      serverError: 'サーバーが一時的に利用できません。後でもう一度お試しください',
      rateLimited: 'リクエストが多すぎます。しばらくしてから再試行してください'
    },

    // Nickname management
    nickname: {
      saved: '保存されたニックネーム',
      switch: 'ニックネームを選択',
      delete: 'ニックネーム削除',
      current: '使用中',
      using: '使用中',
      switchTo: '切り替え',
      noSaved: '保存されたニックネームはありません',
      autoSaveHint: 'ニックネームは自動保存され、次回から簡単に選択できます',
      confirmDelete: 'このニックネームを削除しますか？',
      deleteTitle: 'このニックネームを削除'
    },

    // Help text
    helpText: {
      reloadHint: 'クーポンコードが正しく読み込まれない場合、ここをクリックして再読み込みしてください',
      solutionTitle: '読み込み問題の解決方法：',
      solution1: 'API読み込み中にニックネームを送信すると、クーポンコードが正しく表示されない場合があります',
      solution2: '上の「クーポンコード再読み込み」ボタンをクリック',
      solution3: 'または「終了」をクリックしてニックネームを再入力'
    },

    // Network status
    network: {
      checking: 'クーポンサービス接続確認中...',
      slow: 'クーポンサービスの応答が遅くなっています。お待ちください',
      unreachable: 'クーポンサービスに接続できません。ネットワークをご確認ください',
      corsError: 'iOS Safari互換性の問題'
    },
    nicknameHelpTitle: 'ゲーム内のニックネームとは？',
    nicknameHelp: 'ゲーム内で使用しているニックネームを入力してください（画像参照）。正しく報酬を受け取るために必要です。',
    nicknameDialogTitle: 'ニックネームを選択',

    // クーポンコード機能説明
    helpDialog: {
      title: 'クーポンコード機能ガイド',
      howItWorks: 'これはどのように動作しますか？',
      step1: '一覧を見る：現在使えるコードがそのまま表示されます。コピーして公式の引き換えページで使うこともできます。',
      step2: 'ニックネーム入力：ここで直接引き換えるには、ゲーム内とまったく同じニックネームを入力してください。',
      step3: '引き換えクリック：「引き換え」ボタンを一つずつクリックできます。ウェブサイトがあなたのニックネームと対応するクーポンコードを、ゲーム公式の引き換えサーバーに直接送信します。',
      statusMeaning: '引き換えステータスの意味は？',
      statusDescription: 'ウェブサイトは公式サーバーから返される実際のメッセージに基づいて、異なるステータスを表示します：',
      statusSuccess: '成功（緑色）：あなたのアカウントがこのコードを初回で成功引き換えました。',
      statusUsed: '引き換え済み（黄色）：あなたのアカウントは以前にこのコードを引き換え済みで、重複引き換えはできません。',
      statusFailed: '失敗（赤色）：コードが期限切れ、無効、またはニックネームが間違って入力された可能性があります。',
      importantNote: '重要な注意',
      localStorageNote: '引き換え記録は現在のブラウザにのみ保存されます。他のデバイスやブラウザで使用する場合は、ステータスを確認するために引き換えボタンを再度クリックする必要があります。'
    }
  },

  // News
  news: {
    title: '公式ニュース',
    noData: 'ニュースデータがありません',
    loading: '読み込み中...',
    loadFailed: '読み込み失敗',

    // Date related
    date: {
      today: '今日',
      yesterday: '昨日',
      daysAgo: '日前'
    },

    // Tags
    tags: {
      notice: 'お知らせ',
      maintenance: 'メンテナンス',
      event: 'イベント',
      dev_note: '開発者ノート',
      package_deal: 'パッケージ',
      issue: '既知の問題',
      goods: 'グッズ'
    }
  },

  events: {
    title: 'イベント',
    timeline: 'イベントスケジュール',
    currentEvents: '開催中のイベント',
    upcomingEvents: '開催予定のイベント',
    noActiveEvents: '現在開催中のイベントはありません',
    viewAllSchedule: '全スケジュールを見る',
    useLocalTime: 'ローカル時間を使用',
    serverTime: 'サーバー時間を表示 (UTC+8)',
    localTime: 'あなたの端末の時間を表示',
    ended: '終了',
    remainDays: '{days}日{hours}時間',
    remainHours: '{hours}時間',
    remainUnderHour: '1時間未満',
    permanent: '常設',
    startsIn: '{date} 開始',
    filter_other: '【その他】',
    goToday: '現在へ移動',
    loadFailed: 'イベント情報を読み込めませんでした',
    showEndedEvents: '終了したイベントを表示',
    filter_banner: '【ピックアップ】',
    filter_event: '【イベント】',
    filter_abyss: '【悪魔の城】',
    filter_season: '【シーズンパス】',
    sort_reverse: '並び替え'
  },

  // Official media
  media: {
    title: '公式メディア',
    noData: '最近の公式メディアはありません',
    loading: '読み込み中...',
    loadFailed: '読み込み失敗',
    watchVideo: '動画を見る'
  },

  // Forums
  forums: {
    title: 'コミュニティフォーラム',
    bahamut: 'バハムート',
    bahamutShort: 'バハムート',
    nga: 'NGA',
    ptt: 'PTT',
    x: 'X (Twitter)',
    reddit: 'Reddit',
    naver: 'Naver Lounge',
    noData: 'フォーラムデータがありません',
    loading: '読み込み中...',
    loadFailed: '読み込み失敗'
  },

  // Pixiv card
  pixiv: {
    title: 'Pixiv人気作品',
    viewMore: 'もっと見る',
    noData: '作品データがありません',
    loading: '読み込み中...',
    loadFailed: '読み込み失敗'
  },

  // Settings page
  settings: {
    title: '設定',
    subtitle: '使用体験をカスタマイズ',

    // Display settings
    display: {
      title: '表示設定',
      yuriMode: 'ユリモード',
      yuriModeDescription: '有効にして確かめてみよう。ユリからの謎の祝福が、ページに舞い降りるという噂が…？',
      fontSize: 'フォントサイズ',
      fontSizeDescription: 'インターフェースのフォント表示サイズを調整',
      r18Content: 'R18コンテンツ',
      r18Description: 'R18関連コンテンツを表示',
      websiteIcon: 'ウェブサイトアイコン',
      websiteIconDescription: 'お好みのウェブサイトアイコンを選択',
      iconPage: 'ページ'
    },

    // Content settings
    contentSettings: {
      title: 'コンテンツ設定',
      r18Content: 'Pixiv R18コンテンツ',
      r18Description: '成人向けコンテンツを表示するか（18歳以上必須）',
      aiContent: 'Pixiv AI生成コンテンツ',
      aiDescription: 'AI生成作品を表示するか',
      dailyCheckinReminder: 'デイリーチェックインリマインダー',
      dailyCheckinReminderDescription: 'ウェブショップでデイリーダイヤモンドを取得するようリマインド',
      pushNotifications: 'クーポン通知',
      enablePush: '通知を有効にする',
      pushUnsupported: 'ブラウザ非対応',
      pushDescription: '新しいクーポンコードが利用可能になったら通知を受け取る',
      testNotification: 'テスト通知',
      iosInstallGuide: 'iOSではSafariの共有ボタンをタップし、「ホーム画面に追加」を選択し、ホーム画面からサイトを開くとプッシュ通知が使用できます',
      assistantTitle: 'BD2 Assistant デスクトップペット',
      assistantDesc: 'ログインボーナスの受け取りを忘れたことはありませんか？ブラウザ拡張機能をインストールすれば、バックグラウンドでウェブショップのチェックインを自動完了し、デスクトップペットやクーポン通知を受け取ることができます。',
      assistantSecurity: 'セキュリティと権限について'
    },
    notifications: {
      title: '通知設定'
    },

    // Forum settings
    forumSettings: {
      title: 'フォーラム表示設定',
      description: '表示するフォーラムを選択',
      minRequired: '少なくとも1つのフォーラムソースを選択する必要があります'
    },

    // Data management
    dataManagement: {
      title: 'データ管理',
      clearUserData: 'ユーザーデータクリア',
      clearDescription: '保存されたニックネームと交換記録をクリア',
      clearButton: 'データクリア',
      resetSettings: '設定リセット',
      resetDescription: 'すべての設定をデフォルト値に復元',
      resetButton: 'デフォルトに戻す',
      resetHint: 'すべての設定をデフォルト状態に復元'
    },

    // Actions
    actions: {
      backToHome: 'ホームに戻る'
    },

    // Confirm dialog
    confirmDialog: {
      clearDataTitle: 'データクリア確認',
      clearDataMessage: 'この操作により以下のデータがクリアされます：',
      clearDataItems: [
        '保存されたゲームニックネーム',
        'クーポンコード使用記録',
        'アバター選択記録'
      ],
      clearDataWarning: 'この操作は取り消せません。続行しますか？',

      resetTitle: '設定リセット確認',
      resetMessage: 'この操作によりすべての設定がデフォルト値に復元されます：',
      resetItems: [
        'フォントサイズ：100%',
        'R18コンテンツ：オフ',
        'フォーラム表示：デフォルト'
      ],
      resetWarning: 'すべての設定をリセットしますか？',

      confirm: '確認',
      cancel: 'キャンセル'
    },

    // 成功メッセージ
    success: {
      cleared: 'データがクリアされました',
      reset: '設定がリセットされました',
      saved: '設定が保存されました',
      iconChanged: 'ウェブサイトアイコンが変更されました！',
      forumsUpdated: 'フォーラム設定が更新され、データを再読み込み中...',
      enabled: '通知を有効にしました',
      testNotification: 'テスト通知を送信しました'
    },
    supportTitle: 'The BD2 Pulse の運営を支援する',
    supportContent: `皆さん、こんにちは。このサイトの開発者です。
いつも The BD2 Pulse をご利用いただき、誠にありがとうございます！このツールが皆さんのお役に立てていることを、大変嬉しく思います。
日々増加するアクセスに対応し、サイトの安定したサービスを維持するため、インフラを有料プランにアップグレードいたしました。
もしこのサイトが便利だと感じ、長期的な運営を応援していただけるようでしたら、以下のリンクから「コーヒーを一杯おごる」形でご支援いただけますと幸いです。皆様からのご支援は、サーバーやドメイン費用の維持、そして新機能開発の大きな励みとなります。
いつも温かいご支援、心より感謝申し上げます。`,
    assistantSecurityDialog: {
      title: 'セキュリティと権限について',
      section1Title: '1. トークンの権限に関する真実',
      section1Content: '同期ログインの際、拡張機能はFirebaseの更新トークン（refreshToken）を取得し、ブラウザのローカルに保存します。技術的には、このトークンを所有することは、WebShopのアカウントに対する完全なログイン制御権（ストアでの購入などを含むすべての操作）を持つことと同等です。',
      section2Title: '2. トークンをどのように保護するか？',
      section2Content: '拡張機能は資格情報を100%ローカルのブラウザ（chrome.storage.local）内に保存し、外部サーバーや開発者のサーバーに送信することは決してありません。ソースコードはGitHubで完全に公開されており、公式チェックインAPIを呼び出すロジックのみが含まれ、購入や決済のロジックは一切含まれていません。',
      section3Title: '3. 推奨と選択肢',
      section3Content: 'ローカルでのトークン保存に懸念がある場合は、ウェブショップ同期機能を有効にしないことを強くお勧めします。この機能を有効にしなくても、デスクトップペットやクーポンコードの通知機能は通常通りご利用いただけます。'
    }
  },

  // Feedback page
  feedback: {
    title: 'フィードバック',
    description: 'ユーザー体験の改善にご協力ください',
    cardTitle: 'ご意見をお聞かせください',
    formDescription: '貴重なご意見をお寄せいただき、ありがとうございます。皆様のフィードバックは、ウェブサイトの機能とユーザー体験の継続的な改善に役立てさせていただきます。',
    trackerPromo: {
      title: 'フィードバック追跡',
      description: 'すべての報告と改善状況を確認',
      view: '今すぐ確認'
    },

    // Form
    form: {
      issueType: '問題の種類',
      issueTypePlaceholder: '問題の種類を選択してください',
      description: '詳細な説明',
      descriptionPlaceholder: '遭遇した問題やご提案について詳しく説明してください',
      nickname: 'ニックネーム',
      nicknamePlaceholder: '（任意）',
      submit: 'フィードバック送信'
    },

    // Issue types
    issueTypes: {
      bug: 'クラッシュまたはバグ',
      content: 'テキスト・コンテンツエラー',
      suggestion: '提案',
      other: 'その他'
    },

    // System info
    systemInfo: {
      title: 'システム情報',
      description: '問題解決をより良くサポートするため、デバイス情報を自動的に添付いたします'
    },

    // Validation
    validation: {
      required: 'この項目は必須です',
      maxLength: '長さは{limit}文字を超えることはできません'
    },

    // Errors
    errors: {
      validation: 'フォームのエラーを修正してから送信してください。'
    },

    // Results
    success: '貴重なフィードバックをありがとうございます！ご意見を受け取りました。慎重に評価し、継続的な改善に取り組んでまいります。',
    error: '送信中に不明なエラーが発生しました。後でもう一度お試しください。問題が続く場合は、直接お問い合わせください。',

    // Privacy
    privacy: {
      title: 'プライバシー保護',
      description: 'ご提供いただいたすべての情報は、問題の解決と機能の最適化のためのみに使用されます。プライバシーの保護をお約束いたします。'
    }
  },

  // Common
  common: {
    today: '今日',
    loading: '読み込み中...',
    error: 'エラーが発生しました',
    loadFailed: '読み込み失敗',
    retry: '再試行',
    confirm: '確認',
    cancel: 'キャンセル',
    close: '閉じる',
    save: '保存',
    delete: '削除',
    edit: '編集',
    back: '戻る',
    next: '次へ',
    previous: '前へ',
    submit: '送信',
    reset: 'リセット',
    clear: 'クリア',
    search: '検索',
    filter: 'フィルター',
    sort: '並び替え',
    more: 'もっと見る',
    less: '閉じる',
    expand: '展開',
    collapse: '折りたたむ',
    select: '選択',
    deselect: '選択解除',
    selectAll: 'すべて選択',
    deselectAll: 'すべて選択解除',
    apply: '適用',
    preview: 'プレビュー',
    download: 'ダウンロード',
    upload: 'アップロード',
    copy: 'コピー',
    paste: '貼り付け',
    cut: '切り取り',
    undo: '元に戻す',
    redo: 'やり直し',
    refresh: '更新',
    update: '更新',
    sync: '同期',
    import: 'インポート',
    export: 'エクスポート',
    print: '印刷',
    share: '共有',
    help: 'ヘルプ',
    about: '情報',
    version: 'バージョン',
    settings: '設定',
    profile: 'プロフィール',
    account: 'アカウント',
    logout: 'ログアウト',
    login: 'ログイン',
    register: '登録',
    forgotPassword: 'パスワードを忘れた',
    changePassword: 'パスワード変更',
    success: '成功',
    warning: '警告',
    info: '情報',
    question: '質問',
    yes: 'はい',
    no: 'いいえ',
    ok: 'OK',
    undefined: '未定義',
    null: 'null',
    empty: '空',
    notFound: '見つかりません',
    notAvailable: '利用できません',
    comingSoon: '近日公開',
    maintenance: 'メンテナンス中',
    offline: 'オフライン',
    online: 'オンライン',
    connecting: '接続中',
    connected: '接続済み',
    disconnected: '切断済み',
    syncing: '同期中',
    synced: '同期済み',
    updated: '更新済み',
    saved: '保存済み',
    deleted: '削除済み',
    copied: 'コピー済み',
    pasted: '貼り付け済み',
    uploaded: 'アップロード済み',
    downloaded: 'ダウンロード済み'
  },

  // 週次活動提醒
  weeklyReminder: {
    title: '週次サインイン提醒',
    description: 'ウェブショップで今週の無料抽選券を忘れずに受け取りましょう',
    currentWeek: '第{week}週',
    timeRemaining: '残り時間',
    timeExpired: '今週は終了しました',
    timeRemainingDays: '{days}日{hours}時間',
    timeRemainingHours: '{hours}時間',
    timeRemainingMinutes: '{minutes}分',
    goToWebshop: 'ウェブショップへ',
    completed: '完了',
    remindLater: '後で提醒'
  },


  // 季節イベントリマインダー
  seasonalEvent: {
    title: 'ログインボーナス',
    description: 'チェックインイベントに参加するのを忘れないでください',
    dontShowAgain: '今後表示しない',
    confirmDontShowAgain: 'このイベントリマインダーを永久に非表示にしますか？',
    completed: '完了',
    remindLater: '後で通知',
    goToWebshop: 'チェックインへ'
  },

  // デイリーチェックイン提醒
  dailyCheckin: {
    title: 'デイリーチェックイン提醒',
    currentDate: '{date}',
    description: 'ウェブショップで今日のダイヤを忘れずに受け取りましょう！',
    timeRemaining: '残り時間',
    timeExpired: '今日は終了しました',
    timeRemainingHours: '残り{hours}時間{minutes}分',
    timeRemainingMinutes: '残り{minutes}分',
    remindLater: '後で提醒',
    completed: '完了',
    goToWebshop: 'ウェブショップへ'
  },

  // 從 Android 主畫面開啟時的 WebShop 登入提示
  webshopHint: {
    installedApp: 'ホーム画面から開くとログインできません。先に Chrome で一度ログインしてください。'
  },

  // 關於ページ
  about: {
    title: '情報',
    description: 'The BD2 Pulse について',
    cardTitle: 'サイトについて',
    content: 'The BD2 Pulse は、『ブラウンダスト2』の非公式情報統合プラットフォームで、プレイヤーに便利な情報サービスを提供することを目的としています。最新の引き換えコード、公式アナウンス、コミュニティのトレンディングな議論をリアルタイムで更新し、常にゲームの動向を把握できるようにします。公式ニュース、コミュニティの議論、二次創作などの豊富なコンテンツを集めて、全てのゲーム関連情報に簡単にアクセスできます。',
    openSource: {
      title: 'オープンソース',
      github: 'GitHub',
      figma: 'Figma',
      viewCode: 'コードを表示',
      viewDesign: 'デザインを表示',
      license: 'ライセンス'
    },
    techStack: {
      title: '技術スタック'
    },
    sponsorshipReport: {
      title: '後援レポート',
      openFull: '新しいタブで完全なレポートを開く',
      loadFailed: '読み込み失敗',
      monthlyIncome: '今月の収入 (USD)',
      monthlyGoal: '月間目標 (USD)',
      goalNote: '目標の{goal}ドルは、毎月のウェブサイトのサーバーとドメインの最低費用です。目標を超えた分は、サイト成長基金に充てられます。',
      fund: 'サイト成長基金 (USD)',
      fundNote: '今後のサイト開発と運営のために使用されます。',
      donation: '寄付',
      showAll: 'すべて表示（{count}）',
      collapse: '折りたたむ'
    }
  },

  // フィードバック追跡ページ
  feedbackTracker: {
    title: 'フィードバック追跡',
    back: '戻る',
    scrollToTop: 'トップに戻る',
    description: 'フィードバックの処理状況を確認',
    loading: '読み込み中...',
    noData: 'フィードバック記録がありません',
    noDataDescription: 'まだフィードバックを提出していません',
    feedback: 'フィードバック内容',
    resolution: '対応方法',
    status: {
      completed: '完了',
      inProgress: '処理中',
      pending: '保留中',
      rejected: '却下'
    }
  },

  // 免責事項
  disclaimer: {
    title: '免責事項・著作権情報',
    nav: '免責事項・著作権情報',
    short: '本サイトは非公式なファンサイトであり、『ブラウンダスト2』公式とは一切関係ありません',
    content: {
      title: '免責事項・著作権情報',
      section1: {
        title: 'サイトの位置づけと独立性',
        content: '本ウェブサイト（The BD2 Pulse）は、プレイヤーによって自発的に作成された非公式のファン情報サイトで、『ブラウンダスト2』コミュニティに便利な情報集約サービスを提供することを目的としています。本サイトは、ゲーム開発会社NEOWIZおよび『ブラウンダスト2』運営チームとは一切関係なく、いかなる形の承認や認可も受けていません。'
      },
      section2: {
        title: '知的財産権の帰属',
        content: '本ウェブサイトが引用している『ブラウンダスト2』に関連するすべての商標、キャラクター、画像、テキスト、映像音響およびその他の知的財産権は、その著作権と知的財産権が原権利者（NEOWIZ）に帰属しています。本サイトによるこれらのコンテンツの使用は、公式に発表された「二次創作ガイドライン」および合理的使用原則に従い、コミュニティプレイヤーの参考、議論、交流のためのみに行われています。'
      },
      section3: {
        title: 'コンテンツの正確性',
        content: '本サイトは正確でタイムリーな情報の提供に努めていますが、すべてのコンテンツ（クーポンコードの状態、コミュニティ記事などを含むがこれに限定されない）の絶対的な正確性と即時性を保証することはできません。すべてのゲーム関連の公式情報については、『ブラウンダスト2』公式サイトまたはゲーム内のお知らせを最終的な根拠としてください。'
      },
      section4: {
        title: 'サードパーティコンテンツとリンク',
        content: '本ウェブサイトは、Pixiv、X（Twitter）、バハムートなどのサードパーティプラットフォームからのコンテンツを集約しています。これらのコンテンツの著作権は原作者に帰属します。本サイトは検索の便宜のためにプレビューとリンクを提供するのみで、その内容の正確性や合法性について責任を負いません。これらのサードパーティリンクへのアクセスによって生じるいかなる結果についても、利用者の自己責任とします。'
      },
      section5: {
        title: '非営利宣言とスポンサーシップ',
        content: '本サイトは現在非営利性質です。受け取る可能性のあるすべてのスポンサー資金は、サーバー、ドメイン名などのウェブサイトインフラストラクチャーの維持費用に全額使用され、本サイトの継続的な運営を支援します。'
      },
      section6: {
        title: '著作権問題の連絡',
        content: '私たちはすべての著作権所有者の権利を尊重します。本サイトのいかなるコンテンツがあなたの合法的な権益を侵害していると思われる場合は、フィードバックを通じてご連絡ください。通知を受け取り次第、速やかに審査を行い、関連するコンテンツを削除いたします。'
      }
    }
  }
} 