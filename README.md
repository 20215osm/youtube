# 🚫 YouTube Shorts Blocker

YouTube 쇼츠를 자동으로 차단하는 간단하고 가벼운 Chrome 확장 프로그램입니다.

## ✨ 주요 기능

### 📱 쇼츠(Shorts) 자동 차단
- YouTube 홈페이지, 추천 영상, 검색 결과에서 쇼츠 섹션을 자동으로 감지하고 제거
- 시각적으로 완전히 숨김 처리하여 의도하지 않은 시간 낭비 방지
- 다양한 쇼츠 컴포넌트 감지 (ytd-reel-shelf-renderer, ytd-shorts 등)

### 🎯 간편한 토글
- 팝업에서 켜고 끄기만 하면 즉시 적용
- 설정 저장 및 자동 동기화

## 🚀 설치 방법

### 개발자 모드로 설치
1. Chrome 브라우저에서 `chrome://extensions/` 접속
2. 우측 상단의 "개발자 모드" 토글 활성화
3. "압축해제된 확장 프로그램을 로드합니다" 클릭
4. 이 프로젝트 폴더 선택

## 📖 사용법

### 쇼츠 차단 활성화/비활성화
1. 브라우저 툴바의 확장 프로그램 아이콘 클릭
2. "쇼츠 차단" 토글을 켜거나 끔
3. YouTube 페이지를 새로고침하면 즉시 적용됨

## 🔧 기술 스택

- **Manifest V3**: 최신 Chrome 확장 프로그램 API
- **Content Scripts**: YouTube 페이지 DOM 조작
- **Chrome Storage API**: 설정 데이터 저장
- **MutationObserver**: 실시간 DOM 변경 감지
- **Vanilla JavaScript**: 의존성 없는 순수 JavaScript

## 📁 프로젝트 구조

```
youtube-shorts-blocker/
├── manifest.json          # 확장 프로그램 매니페스트
├── content.js             # YouTube 페이지 콘텐츠 스크립트
├── content.css            # 스타일
├── background.js          # 백그라운드 서비스 워커
├── popup.html             # 팝업 UI
├── popup.css              # 팝업 스타일
├── popup.js               # 팝업 스크립트
└── README.md              # 프로젝트 문서
```

## 🛠️ 개발 정보

### 권한
- `storage`: 설정 데이터 저장
- `activeTab`: 현재 탭 정보 접근
- `https://www.youtube.com/*`: YouTube 사이트 접근

### 브라우저 지원
- Chrome 88+
- Edge 88+
- 기타 Chromium 기반 브라우저

## 🐛 문제 해결

### 차단이 작동하지 않는 경우
1. 확장 프로그램이 활성화되어 있는지 확인
2. YouTube 페이지를 새로고침
3. 팝업에서 쇼츠 차단 토글이 켜져 있는지 확인

---

**더 집중할 수 있는 YouTube 경험을 위해 만들어졌습니다.** 🎯
