# YouTube Content Filter Icons

이 디렉토리에는 Chrome 확장 프로그램에 사용되는 아이콘 파일들이 포함되어야 합니다.

## 필요한 아이콘 크기

- `icon16.png` - 16x16 픽셀
- `icon32.png` - 32x32 픽셀  
- `icon48.png` - 48x48 픽셀
- `icon128.png` - 128x128 픽셀

## 아이콘 디자인 가이드라인

1. **색상**: 그라데이션 (#667eea ~ #764ba2) 또는 단색
2. **스타일**: 필터/깔때기 모양 또는 YouTube 관련 아이콘
3. **배경**: 투명 또는 둥근 모서리
4. **가독성**: 작은 크기에서도 명확하게 보여야 함

## 아이콘 생성 도구

- [Figma](https://figma.com) - 무료 디자인 도구
- [Canva](https://canva.com) - 온라인 디자인 플랫폼
- [GIMP](https://gimp.org) - 무료 이미지 편집기
- [Paint.NET](https://paint.net) - Windows용 무료 이미지 편집기

## 임시 해결책

아이콘 파일이 없는 경우, manifest.json에서 아이콘 관련 설정을 주석 처리하거나 제거할 수 있습니다:

```json
{
  "action": {
    "default_popup": "popup.html",
    "default_title": "YouTube Content Filter"
  }
}
```

## 권장 아이콘

YouTube Content Filter의 특성을 나타내는 아이콘:
- 깔때기 모양 (필터링)
- 체크마크가 있는 화면
- YouTube 로고와 필터 기호 조합
- 방패 모양 (차단/보호)

