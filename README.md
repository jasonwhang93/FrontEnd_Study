# FrontEnd_Study

프론트엔드 개발자를 목표로 공부하는 기록 저장소입니다.
HTML 기초를 정리한 뒤, **CSS부터 차근차근** 다시 공부하고 있습니다.

## 🎯 목표

- CSS의 기본 개념(선택자, 박스 모델, 레이아웃 등)을 직접 코드로 실습하며 익히기
- 이후 반응형 웹, JavaScript까지 단계적으로 확장하기
- 공부한 내용을 꾸준히 커밋해 학습 과정을 기록으로 남기기

## 🛠 개발 환경

- **에디터:** Visual Studio Code
- **미리보기:** Live Server 확장
- **버전 관리:** Git / GitHub

## 📁 폴더 구조

```
FrontEnd_Study/
├── part2-css/                    # 교재 Part 2: CSS
│   ├── ch04-css-basics/          # 4장 웹 스타일링을 위한 CSS 기초 배우기
│   │   ├── 04-01-css-syntax.html # 4.1 CSS 문법 살펴보기
│   │   ├── 04-02-css-apply.html  # 4.2 CSS 적용하기
│   │   ├── 04-03-review.html     # 4.3 1분 퀴즈·마무리·셀프 체크
│   │   └── css/                  # 4장에서 쓰는 외부 스타일 시트
│   ├── ch05-css-selectors/       # 5장 CSS 선택자 다루기
│   │   ├── 05-01-basic-selectors.html          # 5.1 기본 선택자
│   │   ├── 05-02-combinator-selectors.html     # 5.2 조합 선택자
│   │   ├── 05-03-pseudo-element-selectors.html # 5.3 가상 요소 선택자
│   │   ├── 05-04-pseudo-class-selectors.html   # 5.4 가상 클래스 선택자
│   │   ├── 05-05-selector-combination.html     # 5.5 다양한 선택자 조합하기
│   │   ├── 05-06-review.html                   # 5장 1분 퀴즈·마무리·셀프 체크
│   │   └── selfcheck/05-selfcheck.html         # 5장 셀프 체크 결과 확인 페이지
│   ├── ch06-css-properties/      # 6장 CSS 필수 속성 다루기
│   │   ├── 06-01-css-features.html             # 6.1 CSS의 특징 살펴보기
│   │   ├── 06-02-text-properties.html          # 6.2 텍스트 속성으로 텍스트 꾸미기
│   │   ├── 06-03-box-model.html                # 6.3 박스 모델을 구성하는 속성 다루기
│   │   ├── 06-04-background.html               # 6.4 배경 속성으로 요소의 배경 설정하기
│   │   ├── 06-05-position.html                 # 6.5 위치 속성으로 HTML 요소 배치하기
│   │   ├── 06-06-transition.html               # 6.6 전환 효과 속성 적용하기
│   │   ├── 06-07-animation.html                # 6.7 애니메이션 속성으로 전환 효과 제어하기
│   │   ├── 06-08-transform.html                # 6.8 변형 효과 적용하기
│   │   ├── 06-09-web-font.html                 # 6.9 웹 폰트와 아이콘 폰트 사용하기
│   │   └── 06-10-review.html                   # 6장 1분 퀴즈·마무리·셀프 체크
│   └── ch07-css-layout/          # 7장 효과적인 레이아웃을 위한 CSS 속성 다루기
│       ├── 07-01-flexbox.html                  # 7.1 플렉스 박스 레이아웃으로 1차원 레이아웃 설계하기
│       ├── 07-02-grid.html                     # 7.2 그리드 레이아웃으로 2차원 레이아웃 설계하기
│       ├── 07-03-media-query.html              # 7.3 반응형 웹을 위한 미디어 쿼리 사용하기
│       └── 07-04-review.html                   # 7장 1분 퀴즈·마무리·셀프 체크
├── review/                       # 복습 실습 (틀려도 되는 연습장, 자세한 방법은 review/README.md)
│   ├── README.md                 # 복습 방법 · 이름 규칙 · 진행 기록
│   ├── ch04-css-basics/          # 4장 복습 실습 (r04-01-1.html …)
│   ├── ch05-css-selectors/       # 5장 복습 실습
│   ├── ch06-css-properties/      # 6장 복습 실습
│   └── ch07-css-layout/          # 7장 복습 실습
├── css/
│   └── style.css                 # 메인 페이지 스타일시트
├── index.html                    # 메인 페이지
└── README.md
```

### 이름 규칙

- 폴더: `part번호-주제/ch장번호-주제/` (예: `part2-css/ch04-css-basics/`)
- 파일: `장-절-주제.html` — 번호는 두 자리 (예: `04-01-css-syntax.html`)
- 영어 소문자와 하이픈(`-`)만 사용, 한글 제목은 파일 안의 `<title>`과 `<h1>`에 작성
- 하위 절(4.1.1, 4.1.2 …)은 파일 안의 `<section>`으로 나눠 정리
- 복습 실습: `review/ch장번호-주제/r장-절-번호.html` (예: `review/ch05-css-selectors/r05-04-1.html`), 커밋은 `[복습]`으로 시작

## 📚 학습 기록

| 날짜 | 공부한 내용 | 비고 |
|------|-------------|------|
| 2026-11-25 | 프로젝트 시작, 폴더 구조 구성, HTML과 CSS 연결 확인 | GitHub 연동 |
| 2026-11-26 | **4장 CSS 기초** — 4.1 CSS 문법(선택자·선언부, 주석) · 4.2 CSS 적용 방법(내부·외부·인라인) · 4.3 1분 퀴즈·셀프 체크 | `part2-css/ch04-css-basics` |
| 2026-11-27 ~ 11-30 | **5장 CSS 선택자** — 5.1 기본 선택자(전체·태그·아이디·클래스·속성) · 5.2 조합 선택자(그룹·자식·하위·인접 형제·일반 형제) · 5.3 가상 요소(::before·::after) · 5.4 가상 클래스(링크·동적·입력 요소·구조적) · 5.5 선택자 조합 · 1분 퀴즈·마무리·셀프 체크 | `part2-css/ch05-css-selectors` · 12/02 셀프 체크 완료 |

## ▶️ 실행 방법

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/jasonwhang93/FrontEnd_Study.git
   ```
2. VS Code로 폴더를 열고 `index.html`에서 **Go Live**(Live Server)를 누릅니다.
