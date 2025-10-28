// YouTube Shorts Blocker - Content Script
class YouTubeShortsBlocker {
  constructor() {
    this.observer = null;
    this.isShortsBlocked = true;
    this.isInitialized = false;
    
    this.init();
  }

  async init() {
    try {
      await this.loadSettings();
      this.setupObserver();
      this.blockShorts();
      this.isInitialized = true;
      
      console.log('YouTube Shorts Blocker: 초기화 완료');
    } catch (error) {
      console.error('YouTube Shorts Blocker: 초기화 실패', error);
    }
  }

  async loadSettings() {
    try {
      const result = await chrome.storage.sync.get(['isShortsBlocked']);
      this.isShortsBlocked = result.isShortsBlocked !== false;
    } catch (error) {
      console.error('YouTube Shorts Blocker: 설정 로드 실패', error);
    }
  }

  setupObserver() {
    this.observer = new MutationObserver((mutations) => {
      let shouldBlock = false;
      
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldBlock = true;
        }
      });
      
      if (shouldBlock) {
        setTimeout(() => this.blockShorts(), 100);
      }
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  blockShorts() {
    if (!this.isShortsBlocked) return;

    const shortsSelectors = [
      '[id="shorts-container"]',
      '[id*="shorts-container"]',
      'ytd-reel-shelf-renderer',
      'ytd-shorts',
      'ytd-reel-player-overlay-renderer',
      'ytd-reel-item-renderer',
      '[data-testid*="shorts"]',
      '[data-testid*="reel"]'
    ];

    shortsSelectors.forEach(selector => {
      try {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
          if (this.isShortsElement(element) && !element.classList.contains('youtube-filter-blocked')) {
            this.blockElement(element);
          }
        });
      } catch (error) {
        // ignore
      }
    });

    this.detectShortsByContent();
  }

  detectShortsByContent() {
    const isSearchPage = window.location.href.includes('/results');
    
    if (!isSearchPage) {
      const sectionHeaders = document.querySelectorAll('h2, h3, .title, [class*="title"]');
      sectionHeaders.forEach(header => {
        const text = header.textContent.toLowerCase().trim();
        if (text === 'shorts' || text === '쇼츠' || 
            text === '#shorts' || text === 'shorts #shorts') {
          let container = header.closest('ytd-rich-shelf-renderer') || 
                         header.closest('ytd-section-list-renderer') ||
                         header.closest('[class*="shelf"]');
          
          if (container && !container.classList.contains('youtube-filter-blocked')) {
            this.blockElement(container);
          }
        }
      });
    } else {
      this.detectShortsInSearchResults();
    }
  }

  detectShortsInSearchResults() {
    const videoElements = document.querySelectorAll('ytd-video-renderer, ytd-rich-item-renderer');
    videoElements.forEach(video => {
      const links = video.querySelectorAll('a[href]');
      let isShorts = false;
      
      for (let link of links) {
        const href = link.getAttribute('href') || '';
        if (href.includes('/shorts/')) {
          isShorts = true;
          break;
        }
      }
      
      if (isShorts && !video.classList.contains('youtube-filter-blocked')) {
        this.blockElement(video);
      }
    });
  }

  blockElement(element) {
    element.style.display = 'none';
    element.classList.add('youtube-filter-blocked');
  }

  isShortsElement(element) {
    // URL 기반 감지
    const links = element.querySelectorAll('a[href]');
    for (let link of links) {
      const href = link.getAttribute('href') || '';
      if (href.includes('/shorts/')) {
        return true;
      }
    }
    
    // YouTube 컴포넌트 기반 감지
    const tagName = element.tagName.toLowerCase();
    if (tagName === 'ytd-shorts' || 
        tagName === 'ytd-reel-shelf-renderer' ||
        tagName === 'ytd-reel-player-overlay-renderer' ||
        tagName === 'ytd-reel-item-renderer') {
      return true;
    }
    
    // ID 기반 감지
    const id = element.id?.toLowerCase() || '';
    if (id.includes('shorts-container') || 
        id.includes('reel-container') ||
        id === 'shorts-container') {
      return true;
    }
    
    // 클래스명 기반 감지
    const className = element.className.toLowerCase();
    if (className.includes('ytd-shorts') ||
        className.includes('reel-shelf') ||
        className.includes('shorts-container') ||
        className.includes('reel-container')) {
      return true;
    }
    
    // 섹션 제목 기반 감지
    const isSearchPage = window.location.href.includes('/results');
    if (!isSearchPage) {
      const titleElement = element.querySelector('h2, h3, [class*="title"]');
      if (titleElement) {
        const titleText = titleElement.textContent.toLowerCase().trim();
        if (titleText === 'shorts' || 
            titleText === '쇼츠' ||
            titleText === '#shorts' ||
            titleText === 'shorts #shorts') {
          const parentContainer = element.closest('ytd-rich-shelf-renderer, ytd-section-list-renderer');
          if (parentContainer) {
            return true;
          }
        }
      }
    }
    
    // 데이터 속성 기반 감지
    const testId = element.getAttribute('data-testid')?.toLowerCase() || '';
    if (testId.includes('shorts') || testId.includes('reel')) {
      return true;
    }
    
    return false;
  }

  onSettingsChanged() {
    this.loadSettings().then(() => {
      this.blockShorts();
    });
  }
}

// 확장 프로그램 초기화
let blocker = null;

function initializeBlocker() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      blocker = new YouTubeShortsBlocker();
    });
  } else {
    blocker = new YouTubeShortsBlocker();
  }
}

// YouTube 페이지 로드 시 차단기 초기화
if (window.location.hostname === 'www.youtube.com') {
  initializeBlocker();
}

// 설정 변경 메시지 리스너
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'settingsChanged' && blocker) {
    blocker.onSettingsChanged();
  }
});

// 페이지 변경 감지 (YouTube SPA)
let currentUrl = window.location.href;
setInterval(() => {
  if (window.location.href !== currentUrl) {
    currentUrl = window.location.href;
    if (blocker) {
      setTimeout(() => blocker.blockShorts(), 500);
    }
  }
}, 1000);

// 강화된 쇼츠 차단을 위한 주기적 검사
setInterval(() => {
  if (blocker && blocker.isInitialized) {
    blocker.blockShorts();
  }
}, 5000);