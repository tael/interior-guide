# 디자인 시스템

집수리·인테리어 비용을 확인하는 모바일 화면의 기준. [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)(MIT) 의 Design System Generator 결과를 한국어 가이드에 맞게 조정했다.

## 생성기 결과에서 바꾼 것

| 항목 | 생성기 | 적용 | 이유 |
|---|---|---|---|
| 스타일 | Minimalism & Swiss | 그대로 | 비용·절차를 읽는 화면 |
| 색 | 웜 그레이 #78716C + 골드 #D97706 | 테라코타 #9A3412 + 웜 그레이 | 흰 글자와 본문 크기에서 대비 확보 |
| 배경 | #FAF5F2 | 그대로 | |
| 글꼴 | Cinzel / Josefin Sans | Pretendard | 한글 글리프 필요 |
| 구성 | 스크롤 연출 | 검색 → 공정 → 비용 → 질문 | 검색창이 첫 화면인 참고 자료 |

## 색 토큰 (`src/index.css` 의 `@theme`)

| 토큰 | 값 | 용도 | 흰 배경 대비 | canvas 대비 |
|---|---|---|---|---|
| primary | #9A3412 | 버튼, 링크, 선택 상태 | 7.31 | 6.75 |
| primary-strong | #7C2D12 | 눌림 | 9.37 | 8.66 |
| primary-soft | #FBEAE0 | 선택 배경, 아이콘 배경 | | |
| ink | #292524 | 제목, 본문 | 15.17 | 14.02 |
| ink-soft | #57534E | 보조 본문 | 7.63 | 7.05 |
| ink-muted | #6B645E | 메타 정보 | 5.82 | 5.38 |
| ink-idle | #8A8078 | 꺼진 아이콘 전용. 글자에 쓰지 않음 | 3.86 | 3.57 |
| line | #E7DED6 | 테두리 | | |
| surface-alt | #F3ECE6 | 입력칸, 태그 | | |
| canvas | #FAF5F2 | 페이지 배경 | | |

## 규칙

- 컴포넌트에 색 코드를 직접 쓰지 않고 토큰 클래스(`bg-primary`, `text-ink-soft`)를 쓴다
- 아이콘은 lucide-react SVG 만 쓴다. 이모지와 문자 화살표는 쓰지 않는다
- 누르는 요소는 44x44px 이상, `:focus-visible` 외곽선을 지우지 않는다
- 본문 14px 이상, 메타 12px 이상. 간격은 4px 배수, 모서리는 카드 12px
- 모바일(375px)을 먼저 맞추고 768, 1024, 1440px 를 확인한다
- 그라데이션, 유리 효과, 보라·핑크 강조색은 쓰지 않는다
- 이미지는 `public/images/` 에 WebP 로 두고 1장 150KB 이하, `width`·`height`·`alt` 를 적는다. 생성 이미지에 생성 표기 문구나 배지를 붙이지 않는다
- 비용 수치에는 출처 URL 과 확인 날짜를 함께 둔다
- 서버, DB, 외부 API 없이 정적 파일로만 동작한다
