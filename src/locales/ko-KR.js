// Korean language resources
export default {
  // 找不到頁面
  notFound: {
    title: '페이지를 찾을 수 없습니다'
  },

  // 서비스 공지
  serviceAnnouncement: {
    title: '서비스 공지',
    content: '개발자의 개인 일정으로 인해 12월 18일부터 12월 25일까지는 사이트의 일부 실시간 콘텐츠(예: 교환 코드) 업데이트가 지연될 수 있습니다. 불편을 드려 죄송합니다.'
  },
  serviceAnnouncement2026Spring: {
    title: '서비스 공지',
    content: '개발자의 개인 일정으로 인해 4월 17일부터 4월 27일까지 웹사이트의 일부 콘텐츠(쿠폰 코드, 이벤트 타임라인 등) 업데이트가 지연될 수 있습니다. 이용에 불편을 드려 죄송합니다.'
  },

  // Navigation
  nav: {
    home: '홈',
    settings: '설정',
    feedback: '피드백',
    feedbackTracker: '피드백 추적',
    about: '정보',
    switchLanguage: '언어 전환',
    languageSelection: '언어 선택',
    openMenu: '메뉴 열기',
    closeMenu: '메뉴 닫기'
  },

  // Profile/Coupon page
  profile: {
    title: '쿠폰 코드',
    nickname: '게임 닉네임',
    nicknameRequired: '닉네임을 입력해 주세요',
    nicknamePlaceholder: '게임 닉네임',
    nicknameInputPlaceholder: '게임 닉네임을 입력하세요',
    nicknameToClaim: '게임 닉네임을 입력하면 바로 교환',
    noCodes: '사용 가능한 쿠폰 코드가 없습니다',
    loadingTitle: '쿠폰 코드 로딩 중...',
    retryLoadingTitle: '쿠폰 코드 재로딩 중...',
    retryButton: '재로딩',
    processing: '처리 중...',
    expiryDate: '만료',
    claimAll: '일괄 교환',
    manualClaim: '수동 입력',
    manualClaimLabel: '쿠폰 코드',
    manualClaimEmpty: '쿠폰 코드를 입력해 주세요',

    // User profile
    userProfile: {
      clickAvatarToChange: '아바타를 클릭하여 변경 • 닉네임을 클릭하여 전환',
      clickNicknameToSwitch: '닉네임을 클릭하여 전환',
      switchNickname: '전환',
      reenterNickname: '닉네임 다시 입력',
      selectAvatar: '아바타 선택',
      confirmSelection: '선택 확인'
    },

    // API status
    apiStatus: {
      loading: 'API 로딩 중...',
      reloading: '재로딩 중...',
      normal: 'API 연결 정상',
      error: 'API 연결 오류',
      retry: '재시도',
      techDetails: '기술 세부사항'
    },

    // Loading states
    loading: {
      waitingApi: 'API 로딩 대기 중',
      processingData: '쿠폰 코드 데이터 처리 중',
      updatingList: '쿠폰 코드 목록 업데이트 중',
      retryingData: '최신 데이터 재획득 중'
    },

    // Status
    status: {
      limited: '기간 한정',
      available: '현재 사용 가능',
      active: '활성',
      permanent: '영구',
      expired: '기간 만료',
      unknown: '알 수 없음'
    },

    // Action buttons
    actions: {
      copy: '복사',
      copied: '복사됨',
      visitOfficial: '공식 사이트로',
      retry: '재시도',
      clear: '지우기',
      confirm: '확인',
      cancel: '취소',
      reload: '다시 로딩',
      reloadCoupons: '쿠폰 코드 다시 로딩',
      claim: '교환',
      claimed: '교환 완료'
    },

    // 쿠폰 링크
    couponLink: {
      tooltip: '클릭하여 공식 교환 페이지를 열고 쿠폰 코드 복사: {code}'
    },

    // Error messages
    errors: {
      loadFailed: '로딩 실패',
      networkError: '네트워크 연결 오류',
      apiError: 'API 오류',
      unknownError: '알 수 없는 오류',
      nicknameValidationFailed: '닉네임 검증에 실패했습니다. 닉네임이 올바른지 확인해 주세요',
      couponExpired: '쿠폰 코드가 만료되었습니다',
      invalidCoupon: '유효하지 않은 쿠폰 코드',
      alreadyUsed: '이 계정에서는 이미 사용된 코드입니다',
      claimSuccess: '교환 성공',
      claimFailed: '교환에 실패했습니다. 페이지를 새로고침한 후 다시 시도해 주세요',
      requestTimeout: '요청 시간 초과, 다시 시도해 주세요',
      networkConnection: '네트워크 연결에 문제가 있습니다. 네트워크를 확인한 후 다시 시도해 주세요',
      serverError: '서버가 일시적으로 사용할 수 없습니다. 나중에 다시 시도해 주세요',
      rateLimited: '너무 많은 요청입니다. 잠시 후 다시 시도해 주세요'
    },

    // Nickname management
    nickname: {
      saved: '저장된 닉네임',
      switch: '닉네임 선택',
      delete: '닉네임 삭제',
      current: '사용 중',
      using: '사용 중',
      switchTo: '전환',
      noSaved: '저장된 닉네임이 없습니다',
      autoSaveHint: '닉네임을 입력하면 자동으로 저장되어 다음번에 빠르게 선택할 수 있습니다',
      confirmDelete: '이 닉네임을 삭제하시겠습니까?',
      deleteTitle: '이 닉네임 삭제',
      nicknameHelpTitle: '게임 닉네임이란?',
      nicknameHelp: '게임 내 닉네임을 입력해 주세요(이미지 참고). 올바르게 보상을 받으려면 필요합니다.',
      nicknameDialogTitle: '닉네임 선택'
    },

    // Help text
    helpText: {
      reloadHint: '쿠폰 코드가 올바르게 로딩되지 않은 경우, 여기를 클릭하여 다시 로딩하세요',
      solutionTitle: '로딩 문제 해결 방법:',
      solution1: 'API 로딩 중에 닉네임을 제출하면 쿠폰 코드가 올바르게 표시되지 않을 수 있습니다',
      solution2: '위의 "쿠폰 코드 다시 로딩" 버튼을 클릭',
      solution3: '또는 "종료"를 클릭하여 닉네임을 다시 입력'
    },

    // Network status
    network: {
      checking: '쿠폰 서비스 연결 확인 중...',
      slow: '쿠폰 서비스 응답이 느립니다. 잠시만 기다려 주세요',
      unreachable: '쿠폰 서비스에 연결할 수 없습니다. 네트워크를 확인해 주세요',
      corsError: 'iOS Safari 호환성 문제'
    },

    // 쿠폰 코드 기능 설명
    helpDialog: {
      title: '쿠폰 코드 기능 가이드',
      howItWorks: '이것이 어떻게 작동하나요？',
      step1: '목록 보기: 현재 사용할 수 있는 코드가 바로 표시됩니다. 복사해서 공식 교환 페이지에서 직접 사용할 수도 있습니다.',
      step2: '닉네임 입력: 여기서 바로 교환하려면 게임과 똑같은 닉네임을 입력해 주세요.',
      step3: '교환 클릭：「교환」 버튼을 하나씩 클릭할 수 있습니다. 웹사이트가 귀하의 닉네임과 해당 쿠폰 코드를 게임 공식 교환 서버로 직접 전송합니다.',
      statusMeaning: '교환 상태가 무엇을 의미하나요？',
      statusDescription: '웹사이트는 공식 서버에서 반환되는 실제 메시지를 바탕으로 다른 상태를 표시합니다：',
      statusSuccess: '성공（녹색）：귀하의 계정이 해당 코드를 처음으로 성공적으로 획득했습니다.',
      statusUsed: '교환 완료（노란색）：귀하의 계정이 이전에 이미 교환했으며, 중복 교환할 수 없습니다.',
      statusFailed: '실패（빨간색）：코드가 만료되었거나 유효하지 않거나, 닉네임이 잘못 입력되었을 가능성이 있습니다.',
      importantNote: '중요 안내',
      localStorageNote: '교환 기록은 현재 브라우저에만 저장됩니다. 다른 기기나 브라우저에서 사용하는 경우, 상태를 확인하기 위해 교환 버튼을 다시 클릭해야 합니다.'
    }
  },

  // News
  news: {
    title: '공식 뉴스',
    noData: '뉴스 데이터가 없습니다',
    loading: '로딩 중...',
    loadFailed: '로딩 실패',

    // Date related
    date: {
      today: '오늘',
      yesterday: '어제',
      daysAgo: '일 전'
    },

    // Tags
    tags: {
      notice: '공지사항',
      maintenance: '점검',
      event: '이벤트',
      dev_note: '개발자 노트',
      package_deal: '패키지',
      issue: '알려진 문제',
      goods: '굿즈'
    }
  },

  events: {
    title: '이벤트',
    timeline: '이벤트 일정',
    currentEvents: '진행 중인 이벤트',
    upcomingEvents: '진행 예정 이벤트',
    noActiveEvents: '현재 진행 중인 이벤트가 없습니다.',
    useLocalTime: '현지 시간 사용',
    serverTime: '서버 시간 표시 (UTC+8)',
    localTime: '기기의 현지 시간을 표시합니다',
    ended: '종료됨',
    remainDays: '{days}일 {hours}시간',
    remainHours: '{hours}시간',
    remainUnderHour: '1시간 미만',
    permanent: '상시',
    startsIn: '{date} 시작',
    filter_other: '[기타]',
    goToday: '현재로 이동',
    loadFailed: '이벤트 정보를 불러오지 못했습니다',
    viewAllSchedule: '전체 이벤트 일정',
    showEndedEvents: '종료된 이벤트 표시',
    filter_banner: '[픽업]',
    filter_event: '[이벤트]',
    filter_abyss: '[악마성]',
    filter_season: '[시즌 패스]',
    sort_reverse: '정렬 반전'
  },

  // Official media
  media: {
    title: '공식 미디어',
    noData: '최근 공식 미디어가 없습니다',
    loading: '로딩 중...',
    loadFailed: '로딩 실패',
    watchVideo: '비디오 시청'
  },

  // Forums
  forums: {
    title: '커뮤니티 포럼',
    bahamut: '바하무트',
    bahamutShort: '바하무트',
    nga: 'NGA',
    ptt: 'PTT',
    x: 'X (Twitter)',
    reddit: 'Reddit',
    naver: 'Naver Lounge',
    noData: '포럼 데이터가 없습니다',
    loading: '로딩 중...',
    loadFailed: '로딩 실패'
  },

  // Pixiv card
  pixiv: {
    title: 'Pixiv 인기 작품',
    viewMore: '더 보기',
    noData: '작품 데이터가 없습니다',
    loading: '로딩 중...',
    loadFailed: '로딩 실패'
  },

  // Settings page
  settings: {
    title: '설정',
    subtitle: '사용 경험을 맞춤 설정하세요',

    // Display settings
    display: {
      title: '표시 설정',
      yuriMode: '유리 모드',
      yuriModeDescription: '한번 켜보세요... 페이지에 유리의 신비로운 축복이 내려온다는 소문이 있던데요...?',
      fontSize: '글꼴 크기',
      fontSizeDescription: '인터페이스 글꼴 표시 크기 조정',
      r18Content: 'R18 콘텐츠',
      r18Description: 'R18 관련 콘텐츠 표시',
      websiteIcon: '웹사이트 아이콘',
      websiteIconDescription: '마음에 드는 웹사이트 아이콘을 선택하세요',
      iconPage: '페이지'
    },

    // Content settings
    contentSettings: {
      title: '콘텐츠 설정',
      r18Content: 'Pixiv R18 콘텐츠',
      r18Description: '성인 콘텐츠 표시 여부 (18세 이상 필요)',
      aiContent: 'Pixiv AI 생성 콘텐츠',
      aiDescription: 'AI로 생성된 작품 표시 여부',
      dailyCheckinReminder: '데일리 체크인 알림',
      dailyCheckinReminderDescription: '웹샵에서 데일리 다이아몬드를 받도록 알림',
      pushNotifications: '쿠폰 푸시 알림',
      enablePush: '알림 활성화',
      pushUnsupported: '브라우저 미지원',
      pushDescription: '새 쿠폰 코드가 있을 때 알림 받기',
      testNotification: '테스트 알림',
      iosInstallGuide: 'iOS에서는 Safari 공유 버튼을 탭하고 "홈 화면에 추가"를 선택한 후, 홈 화면에서 사이트를 열어야 푸시 알림을 사용할 수 있습니다',
      assistantTitle: 'BD2 Assistant 데스크톱 펫',
      assistantDesc: '출석 체크를 깜빡하신 적이 있나요? 브라우저 확장 프로그램을 설치하여 백그라운드에서 웹숍 출석 체크를 자동으로 완료하고, 데스크톱 펫 및 쿠폰 알림을 받아보세요.',
      assistantSecurity: '보안 및 권한 안내'
    },
    notifications: {
      title: '알림 설정'
    },

    // Forum settings
    forumSettings: {
      title: '포럼 표시 설정',
      description: '표시할 포럼 선택',
      minRequired: '최소 하나의 포럼 소스를 선택해야 합니다'
    },

    // Data management
    dataManagement: {
      title: '데이터 관리',
      clearUserData: '사용자 데이터 지우기',
      clearDescription: '저장된 닉네임과 교환 기록 지우기',
      clearButton: '데이터 지우기',
      resetSettings: '설정 초기화',
      resetDescription: '모든 설정을 기본값으로 복원',
      resetButton: '기본값으로 복원',
      resetHint: '모든 설정을 기본 상태로 복원'
    },

    // Actions
    actions: {
      backToHome: '홈으로 돌아가기'
    },

    // Confirm dialog
    confirmDialog: {
      clearDataTitle: '데이터 지우기 확인',
      clearDataMessage: '이 작업으로 다음 데이터가 지워집니다:',
      clearDataItems: [
        '저장된 게임 닉네임',
        '쿠폰 코드 사용 기록',
        '아바타 선택 기록'
      ],
      clearDataWarning: '이 작업은 되돌릴 수 없습니다. 계속하시겠습니까?',

      resetTitle: '설정 초기화 확인',
      resetMessage: '이 작업으로 모든 설정이 기본값으로 복원됩니다:',
      resetItems: [
        '글꼴 크기: 100%',
        'R18 콘텐츠: 끄기',
        '포럼 표시: 기본값'
      ],
      resetWarning: '모든 설정을 초기화하시겠습니까?',

      confirm: '확인',
      cancel: '취소'
    },

    // 성공 메시지
    success: {
      cleared: '데이터가 지워졌습니다',
      reset: '설정이 초기화되었습니다',
      saved: '설정이 저장되었습니다',
      iconChanged: '웹사이트 아이콘이 변경되었습니다!',
      forumsUpdated: '포럼 설정이 업데이트되어 데이터를 다시 로드 중...',
      enabled: '알림이 활성화되었습니다',
      testNotification: '테스트 알림을 전송했습니다'
    },
    supportTitle: 'The BD2 Pulse 운영 지원하기',
    supportContent: `안녕하세요, 이 사이트의 개발자입니다.
The BD2 Pulse를 이용해주시는 모든 유저분들께 감사드립니다! 이 작은 툴이 여러분께 도움이 된다는 것이 저에게는 가장 큰 동기 부여가 됩니다.
증가하는 트래픽에 대응하고 안정적인 서비스를 계속 제공하기 위해, 사이트 인프라를 유료 플랜으로 업그레이드했습니다.
만약 이 사이트가 유용하다고 생각하시고, 장기적인 운영을 지원하고 싶으시다면, 아래 링크를 통해 "커피 한 잔 사주기"로 후원해주시면 감사하겠습니다. 여러분의 모든 후원은 서버 및 도메인 비용으로 직접 사용되며, 제가 사이트를 유지하고 새로운 기능을 개발하는 데 큰 힘이 됩니다.
다시 한번 여러분의 성원에 감사드립니다!`,
    assistantSecurityDialog: {
      title: '보안 및 권한 안내',
      section1Title: '1. 토큰 권한에 관한 진실',
      section1Content: '동기화 로그인 시, 확장 프로그램은 Firebase 리프레시 토큰(refreshToken)을 획득하여 브라우저 로컬에 저장합니다. 기술적으로 이 토큰을 소유하는 것은 웹숍 계정에 대한 완전한 로그인 제어권(상점 구매 등을 포함한 모든 작업)을 갖는 것과 같습니다.',
      section2Title: '2. 토큰을 보호하는 방법',
      section2Content: '확장 프로그램은 모든 자격 증명을 100% 사용자 브라우저 로컬(chrome.storage.local)에만 저장하며, 외부나 개발자 서버로 토큰을 전송하지 않습니다. 소스 코드는 GitHub에 완전히 공개되어 공개 검증을 받고 있으며, 코드에는 공식 출석 체크 API를 호출하는 로직만 포함되어 있고 구매나 결제 기능은 전혀 없습니다.',
      section3Title: '3. 권장 및 선택권',
      section3Content: '로컬 토큰 저장에 대해 우려가 있으시다면 웹숍 동기화 기능을 활성화하지 않는 것을 강력히 권장합니다. 이 기능을 활성화하지 않아도 데스크톱 펫 및 쿠폰 코드 알림 기능은 정상적으로 이용하실 수 있습니다.'
    }
  },

  // Feedback page
  feedback: {
    title: '피드백',
    description: '사용 경험 개선에 도움을 주세요',
    cardTitle: '의견을 공유해 주세요',
    formDescription: '소중한 의견을 제공해 주셔서 감사합니다. 여러분의 피드백은 웹사이트 기능과 사용자 경험을 지속적으로 개선하는 데 도움이 됩니다.',
    trackerPromo: {
      title: '피드백 추적',
      description: '모든 보고 및 개선 사항의 처리 상태 확인',
      view: '지금 보기'
    },

    // Form
    form: {
      issueType: '문제 유형',
      issueTypePlaceholder: '문제 유형을 선택하세요',
      description: '상세 설명',
      descriptionPlaceholder: '겪으신 문제나 제안 사항에 대해 설명해 주세요',
      nickname: '닉네임',
      nicknamePlaceholder: '(선택사항)',
      submit: '피드백 전송'
    },

    // Issue types
    issueTypes: {
      bug: '앱 충돌 또는 버그',
      content: '텍스트/콘텐츠 오류',
      suggestion: '제안',
      other: '기타'
    },

    // System info
    systemInfo: {
      title: '시스템 정보',
      description: '문제 해결을 더 잘 지원하기 위해 기기 정보를 자동으로 첨부합니다'
    },

    // Validation
    validation: {
      required: '이 항목은 필수입니다',
      maxLength: '길이는 {limit}자를 초과할 수 없습니다'
    },

    // Errors
    errors: {
      validation: '양식의 오류를 수정한 후 제출해 주세요.'
    },

    // Results
    success: '소중한 피드백 감사합니다! 의견을 성공적으로 받았으며, 신중히 평가하여 지속적으로 개선해 나가겠습니다.',
    error: '전송 중 알 수 없는 오류가 발생했습니다. 나중에 다시 시도해 주세요. 문제가 지속되면 직접 연락해 주세요.',

    // Privacy
    privacy: {
      title: '개인정보 보호',
      description: '제공해 주신 모든 정보는 문제 해결과 기능 최적화를 위해서만 사용됩니다. 개인정보 보호를 약속드립니다.'
    }
  },

  // Common
  common: {
    today: '오늘',
    loading: '로딩 중...',
    error: '오류가 발생했습니다',
    loadFailed: '로딩 실패',
    retry: '재시도',
    confirm: '확인',
    cancel: '취소',
    close: '닫기',
    save: '저장',
    delete: '삭제',
    edit: '편집',
    back: '뒤로',
    next: '다음',
    previous: '이전',
    submit: '제출',
    reset: '초기화',
    clear: '지우기',
    search: '검색',
    filter: '필터',
    sort: '정렬',
    more: '더 보기',
    less: '접기',
    expand: '펼치기',
    collapse: '접기',
    select: '선택',
    deselect: '선택 해제',
    selectAll: '모두 선택',
    deselectAll: '모두 선택 해제',
    apply: '적용',
    preview: '미리보기',
    download: '다운로드',
    upload: '업로드',
    copy: '복사',
    paste: '붙여넣기',
    cut: '잘라내기',
    undo: '실행 취소',
    redo: '다시 실행',
    refresh: '새로고침',
    update: '업데이트',
    sync: '동기화',
    import: '가져오기',
    export: '내보내기',
    print: '인쇄',
    share: '공유',
    help: '도움말',
    about: '정보',
    version: '버전',
    settings: '설정',
    profile: '프로필',
    account: '계정',
    logout: '로그아웃',
    login: '로그인',
    register: '등록',
    forgotPassword: '비밀번호 찾기',
    changePassword: '비밀번호 변경',
    success: '성공',
    warning: '경고',
    info: '정보',
    question: '질문',
    yes: '예',
    no: '아니오',
    ok: '확인',
    undefined: '정의되지 않음',
    null: 'null',
    empty: '비어있음',
    notFound: '찾을 수 없음',
    notAvailable: '사용할 수 없음',
    comingSoon: '곧 출시',
    maintenance: '점검 중',
    offline: '오프라인',
    online: '온라인',
    connecting: '연결 중',
    connected: '연결됨',
    disconnected: '연결 끊김',
    syncing: '동기화 중',
    synced: '동기화됨',
    updated: '업데이트됨',
    saved: '저장됨',
    deleted: '삭제됨',
    copied: '복사됨',
    pasted: '붙여넣기됨',
    uploaded: '업로드됨',
    downloaded: '다운로드됨'
  },

  // 주간 활동 알림
  weeklyReminder: {
    title: '주간 출석 알림',
    description: '웹샵에서 이번 주 무료 추첨권을 받는 것을 잊지 마세요',
    currentWeek: '제{week}주',
    timeRemaining: '남은 시간',
    timeExpired: '이번 주가 종료되었습니다',
    timeRemainingDays: '{days}일 {hours}시간',
    timeRemainingHours: '{hours}시간',
    timeRemainingMinutes: '{minutes}분',
    goToWebshop: '웹샵으로 이동',
    completed: '완료',
    remindLater: '나중에 알림'
  },


  // 시즌 이벤트 알림
  seasonalEvent: {
    title: '출석 이벤트',
    description: '출석 이벤트 참여를 잊지 마세요',
    dontShowAgain: '다시 보지 않기',
    confirmDontShowAgain: '이 이벤트 알림을 영구적으로 숨기시겠습니까?',
    completed: '완료',
    remindLater: '나중에 알림',
    goToWebshop: '출석 체크하러 가기'
  },

  // 데일리 체크인 알림
  dailyCheckin: {
    title: '데일리 체크인 알림',
    currentDate: '{date}',
    description: '웹샵에서 오늘의 다이아를 받는 것을 잊지 마세요!',
    timeRemaining: '남은 시간',
    timeExpired: '오늘이 종료되었습니다',
    timeRemainingHours: '남은 {hours}시간 {minutes}분',
    timeRemainingMinutes: '남은 {minutes}분',
    remindLater: '나중에 알림',
    completed: '완료',
    goToWebshop: '웹샵으로 이동'
  },

  // 從 Android 主畫面開啟時的 WebShop 登入提示
  webshopHint: {
    installedApp: '홈 화면에서 열면 로그인할 수 없습니다. 먼저 Chrome에서 한 번 로그인해 주세요.'
  },

  // 정보 페이지
  about: {
    title: '정보',
    description: 'The BD2 Pulse에 대해',
    cardTitle: '사이트 정보',
    content: 'The BD2 Pulse는 『브라운더스트 2』의 비공식 정보 통합 플랫폼으로, 플레이어들에게 편리한 정보 서비스를 제공하는 것을 목적으로 합니다. 최신 교환 코드, 공식 공지, 커뮤니티 트렌딩 토론을 실시간으로 업데이트하여 언제든 게임 동향을 파악할 수 있도록 합니다. 공식 뉴스, 커뮤니티 토론, 2차 창작 등 풍부한 콘텐츠를 모아 모든 게임 관련 정보를 쉽게 접근할 수 있습니다.',
    openSource: {
      title: '오픈 소스',
      github: 'GitHub',
      figma: 'Figma',
      viewCode: '코드 보기',
      viewDesign: '디자인 보기',
      license: '라이선스'
    },
    techStack: {
      title: '기술 스택'
    },
    sponsorshipReport: {
      title: '후원 리포트',
      openFull: '새 탭에서 전체 리포트 열기',
      loadFailed: '로딩 실패',
      monthlyIncome: '이번 달 수입 (USD)',
      monthlyGoal: '월간 목표 (USD)',
      goalNote: '목표 금액 ${goal}은 매월 웹사이트 서버 및 도메인 유지를 위한 최소 비용입니다. 목표를 초과한 금액은 웹사이트 성장 기금으로 적립됩니다.',
      fund: '웹사이트 성장 기금 (USD)',
      fundNote: '향후 웹사이트 개발 및 유지보수에 사용돼요.',
      donation: '후원',
      showAll: '모두 보기 ({count})',
      collapse: '접기'
    }
  },

  // 피드백 추적 페이지
  feedbackTracker: {
    title: '피드백 추적',
    back: '돌아가기',
    scrollToTop: '맨 위로',
    description: '피드백 처리 상태 확인',
    loading: '로딩 중...',
    noData: '피드백 기록이 없습니다',
    noDataDescription: '아직 피드백을 제출하지 않았습니다',
    feedback: '피드백 내용',
    resolution: '처리 방법',
    status: {
      completed: '완료',
      inProgress: '처리 중',
      pending: '대기 중',
      rejected: '거부됨'
    }
  },

  // 면책 조항
  disclaimer: {
    title: '면책 조항 및 저작권 정보',
    nav: '면책 조항 및 저작권 정보',
    short: '본 사이트는 비공식 팬 사이트로 『브라운더스트 2』 공식과는 전혀 관련이 없습니다',
    content: {
      title: '면책 조항 및 저작권 정보',
      section1: {
        title: '웹사이트 위치 및 독립성',
        content: '본 웹사이트(The BD2 Pulse)는 플레이어가 자발적으로 만든 비공식 팬 정보 사이트로, 『브라운더스트 2』 커뮤니티에 편리한 정보 집약 서비스를 제공하는 것을 목적으로 합니다. 본 사이트는 게임 개발사 NEOWIZ 및 『브라운더스트 2』 운영팀과는 전혀 관련이 없으며, 어떠한 형태의 승인이나 인가도 받지 않았습니다.'
      },
      section2: {
        title: '지적재산권 귀속',
        content: '본 웹사이트가 인용하는 『브라운더스트 2』 관련 모든 상표, 캐릭터, 이미지, 텍스트, 영상음향 및 기타 지적재산권은 그 저작권과 지적재산권이 원권리자(NEOWIZ)에게 귀속됩니다. 본 사이트의 이러한 콘텐츠 사용은 공식 발표된 「2차 창작 가이드라인」 및 합리적 사용 원칙에 따라 커뮤니티 플레이어의 참고, 토론, 교류 용도로만 사용됩니다.'
      },
      section3: {
        title: '콘텐츠의 정확성',
        content: '본 사이트는 정확하고 시의적절한 정보 제공에 최선을 다하지만, 모든 콘텐츠(쿠폰 코드 상태, 커뮤니티 기사 등을 포함하되 이에 국한되지 않음)의 절대적인 정확성과 즉시성을 보장할 수는 없습니다. 모든 게임 관련 공식 정보는 『브라운더스트 2』 공식 웹사이트 또는 게임 내 공지를 최종 근거로 삼아주시기 바랍니다.'
      },
      section4: {
        title: '제3자 콘텐츠 및 링크',
        content: '본 웹사이트는 Pixiv, X(Twitter), 바하무트 등 제3자 플랫폼의 콘텐츠를 집약하고 있습니다. 이러한 콘텐츠의 저작권은 원작자에게 귀속됩니다. 본 사이트는 편리한 검색을 위해 미리보기와 링크만 제공하며, 해당 콘텐츠의 정확성이나 합법성에 대해서는 책임지지 않습니다. 이러한 제3자 링크 방문으로 발생하는 모든 결과는 사용자 본인이 책임져야 합니다.'
      },
      section5: {
        title: '비영리 선언 및 후원',
        content: '본 사이트는 현재 비영리 성질입니다. 받을 수 있는 모든 후원금은 전액 서버, 도메인 이름 등 웹사이트 기본 인프라 유지 비용에 사용되어 본 사이트의 지속적인 운영을 지원합니다.'
      },
      section6: {
        title: '저작권 문제 연락',
        content: '저희는 모든 저작권 소유자의 권리를 존중합니다. 본 사이트의 어떤 콘텐츠가 귀하의 합법적인 권익을 침해한다고 생각되시면, 피드백을 통해 연락해 주시기 바랍니다. 통지를 받은 후 즉시 검토하여 관련 콘텐츠를 삭제하겠습니다.'
      }
    }
  }
} 