// YouTube Shorts Blocker - Popup Script

class PopupManager {
    constructor() {
        this.settings = {
            isShortsBlocked: true
        };
        
        this.init();
    }

    async init() {
        await this.loadSettings();
        this.setupEventListeners();
        this.updateUI();
    }

    async loadSettings() {
        try {
            const result = await chrome.storage.sync.get(['isShortsBlocked']);
            
            this.settings = {
                isShortsBlocked: result.isShortsBlocked !== false
            };
        } catch (error) {
            console.error('팝업: 설정 로드 실패', error);
        }
    }

    async saveSettings() {
        try {
            await chrome.storage.sync.set(this.settings);
            
            // 현재 YouTube 탭에 설정 변경 알림
            const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
            if (tab.url?.includes('youtube.com')) {
                chrome.tabs.sendMessage(tab.id, {
                    type: 'settingsChanged'
                }).catch(() => {
                    // 메시지 전송 실패 시 무시
                });
            }
        } catch (error) {
            console.error('팝업: 설정 저장 실패', error);
        }
    }

    setupEventListeners() {
        // 쇼츠 차단 토글
        const shortsToggle = document.getElementById('shortsToggle');
        if (shortsToggle) {
            shortsToggle.addEventListener('change', (e) => {
                this.settings.isShortsBlocked = e.target.checked;
                this.saveSettings();
                this.updateStatus();
            });
        }
    }

    updateUI() {
        // 쇼츠 토글 상태
        const shortsToggle = document.getElementById('shortsToggle');
        if (shortsToggle) {
            shortsToggle.checked = this.settings.isShortsBlocked;
        }
        
        // 상태 업데이트
        this.updateStatus();
    }

    updateStatus() {
        const indicator = document.getElementById('statusIndicator');
        if (!indicator) return;
        
        const dot = indicator.querySelector('.status-dot');
        const text = indicator.querySelector('.status-text');
        
        if (!dot || !text) return;
        
        const hasShortsBlocking = this.settings.isShortsBlocked;
        
        if (hasShortsBlocking) {
            dot.classList.remove('inactive');
            dot.classList.add('active');
            text.textContent = '활성 (쇼츠차단)';
        } else {
            dot.classList.remove('active');
            dot.classList.add('inactive');
            text.textContent = '비활성';
        }
    }
}

// 팝업 초기화
document.addEventListener('DOMContentLoaded', () => {
    new PopupManager();
});

// 설정 변경 감지
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync') {
        // 설정이 변경되면 UI 업데이트
        window.location.reload();
    }
});
