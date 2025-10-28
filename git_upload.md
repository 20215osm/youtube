# GitHub에 업로드하기

## 방법 1: Git Bash에서 명령어 실행

### 1. Git Bash 실행
Git 설치 시 함께 설치된 "Git Bash"를 실행하세요.

### 2. 프로젝트 폴더로 이동
```bash
cd "/c/Users/a/Desktop/20215봉학"
```

### 3. Git 저장소 초기화 및 커밋
```bash
# Git 저장소 초기화
git init

# 모든 파일 추가
git add .

# 첫 번째 커밋
git commit -m "Initial commit: YouTube Shorts Blocker"
```

### 4. GitHub 원격 저장소 연결 및 업로드
```bash
# 브랜치 이름을 main으로 변경
git branch -M main

# GitHub 저장소 URL 연결 (YOUR_USERNAME을 실제 사용자명으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/youtube-shorts-blocker.git

# 코드 업로드
git push -u origin main
```

---

## 방법 2: 명령 프롬프트(CMD)에서 실행

### 1. 명령 프롬프트 실행
Windows 키 + R → `cmd` 입력

### 2. 프로젝트 폴더로 이동
```cmd
cd "C:\Users\a\Desktop\20215봉학"
```

### 3. Git 명령어 실행
나머지는 Git Bash와 동일합니다.

---

## 방법 3: Visual Studio Code 사용 (가장 쉬움)

### 1. VS Code에서 프로젝트 폴더 열기
파일 탐색기에서 폴더 우클릭 → "Open with Code"

### 2. 소스 제어 탭 클릭
좌측 사이드바에서 세 번째 아이콘(분기 모양) 클릭

### 3. "Initialize Repository" 클릭

### 4. "✓" 아이콘 클릭하여 모든 파일 스테이징

### 5. 커밋 메시지 입력 후 "Commit" 클릭

### 6. 원격 저장소 연결
- "..." 메뉴 → "Push to..." 클릭
- GitHub 저장소 URL 입력

---

## 참고사항

### GitHub 저장소 만들기
1. https://github.com 접속
2. 로그인
3. 우측 상단 "+" → "New repository"
4. Repository name: `youtube-shorts-blocker`
5. "Create repository" 클릭

### 인증
GitHub 푸시 시 사용자명과 Personal Access Token이 필요합니다.
- Settings → Developer settings → Personal access tokens → Generate new token

