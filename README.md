# 김여진 — 포트폴리오

포토그래퍼 · 비디오그래퍼 · PD 김여진의 원페이지 포트폴리오입니다.
빌드 도구 없이 `index.html`, `styles.css`, `script.js` 세 파일로만 동작합니다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 전체 내용(히어로 · 작업물 · 장비 · 일하는 방식 · 이력 · 연락처) |
| `styles.css` | 올리브 그린 다크 테마의 에디토리얼 스타일과 반응형 레이아웃 |
| `script.js` | 스크롤 위치 표시, 복사 버튼 토스트, 등장 애니메이션 |

## 로컬에서 보기

`index.html`을 브라우저로 열면 바로 보입니다. 폰트는 Pretendard(CDN)를 불러오고,
인터넷이 없으면 시스템 한글 폰트로 대체됩니다.

## GitHub Pages에 올리기

1. GitHub에서 새 저장소를 만듭니다. (예: `portfolio`)
2. 이 폴더의 세 파일을 저장소 최상위에 올립니다.
3. 저장소 **Settings → Pages** 에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)` 로 지정합니다.
4. 잠시 뒤 `https://<아이디>.github.io/portfolio/` 주소로 공개됩니다.

주소를 `https://<아이디>.github.io/` 처럼 저장소 이름 없이 쓰고 싶다면
저장소 이름을 `<아이디>.github.io` 로 만들면 됩니다.

## 내용 바꾸는 곳

- **작업물 카드**: `index.html`의 `.work-grid` 안 카드들을 복사해 늘리거나 줄입니다.
  카드마다 `shot-tag`(분야), `shot-word`(제목), `shot-note`(상태 안내), `chip`(역할)을 바꾸면 됩니다.
- **이력 항목**: `#history` 안 `.timeline` 의 `<li>` 를 복사해 연도를 바꿉니다.
- **연락처**: `#contact` 의 `href`(`tel:`, `mailto:`)와 `data-copy` 값을 함께 바꿔 주세요.

## 썸네일 넣기

지금은 작업물에 실제 이미지 대신 글자로 된 자리표시가 들어 있습니다.
썸네일이 준비되면 `.shot` 안쪽을 아래처럼 바꾸면 됩니다.

```html
<div class="shot" aria-hidden="true">
  <img src="images/love-and-battle.jpg" alt="">
  <span class="shot-tag">웹예능</span>
</div>
```

`styles.css` 에 `.shot img` 용 규칙이 이미 들어 있어서, `img` 만 넣으면 카드 비율에 맞춰 잘립니다.

## 참고

- 색은 `styles.css` 맨 위 `:root` 변수에서 한 번에 바꿀 수 있습니다. 올리브 그린 테마는
  배경 `--bg: #111510`, 본문 `--fg: #F2F4EC`, 포인트 `--accent: #A3BC78` 세 값이 중심입니다.
- 모든 링크는 실제 주소(인스타그램, 메일, 전화)만 사용했습니다.
