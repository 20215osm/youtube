// YouTube Shorts Blocker - Background Script

// 확장 프로그램 설치 시 초기 설정
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // 기본 설정값 저장
    chrome.storage.sync.set({
      isShortsBlocked: true
    });
  }
});

// 탭 업데이트 감지
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url?.includes('youtube.com')) {
    // YouTube 페이지 로드 완료 시 설정 변경 알림
    chrome.tabs.sendMessage(tabId, {
      type: 'settingsChanged'
    }).catch(() => {
      // 메시지 전송 실패 시 무시 (페이지가 아직 로드되지 않았을 수 있음)
    });
  }
});

// 설정 변경 감지
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync') {
    // YouTube 탭에 설정 변경 알림
    chrome.tabs.query({url: 'https://www.youtube.com/*'}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, {
          type: 'settingsChanged'
        }).catch(() => {
          // 메시지 전송 실패 시 무시
        });
      });
    });
  }
});
