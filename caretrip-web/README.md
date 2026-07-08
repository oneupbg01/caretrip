# CareTrip 홈페이지 (ケアトリップ)

일본·중국 등 외국인이 한국에서 병원 치료를 쉽게 받도록 돕는 의료관광 플랫폼
**케어트립(CareTrip)**의 소개 웹사이트입니다. 주 타깃은 일본인.

- 앱(Google Play): https://play.google.com/store/apps/details?id=kr.caretrip.app
- 기준 기획: 부모 폴더의 `케어트립 홈페이지 기획.pptx` (사이트맵/구조 마스터 플랜)

## 폴더 구조

```
caretrip-web/            ← 배포 가능한 자립형 리포 (이 폴더가 git root)
├─ index.html            메인 (히어로 + 캐러셀)
├─ about.html            케어트립 소개
├─ treatments.html       추천 시술
├─ benefits.html         케어트립만의 특전
├─ guide.html            이용 방법
├─ columns.html          한국 미용의료 칼럼
├─ reviews.html          후기
├─ faq.html              자주하는 질문
├─ hospitals.html        제휴 병원
├─ assets/
│  ├─ style.css          전체 스타일 (색상은 :root 변수로 중앙 관리)
│  └─ app.js             공통 스크립트 (nav/i18n/캐러셀/데이터)
├─ img/                  사이트에서 쓰는 이미지 (아이콘 1 + 앱스토어 소개 16)
├─ .gitignore
└─ README.md
```

## 주요 기능

- 한국어 / 일본어 전환 (버튼 + 언어별 이미지 교체)
- 상단 앱 이미지 캐러셀 (5초 자동 순환)
- 진료 분야(피부과·성형외과·치과·한방)별 병원·시술 안내
- PPT 사이트맵 nav 8개 섹션 반영

## 로컬 미리보기

순수 정적 사이트(헤더/푸터는 JS로 직접 주입)라 `index.html`을 브라우저로
바로 열어도 동작합니다. 로컬 서버로 열고 싶으면:

```powershell
# Python이 있으면
python -m http.server 5500
# 이후 브라우저에서 http://localhost:5500
```

## 색상 톤

메인 팔레트는 `assets/style.css` 최상단 `:root` 변수에서 관리합니다.
2026-07 기준으로 진한 파랑 → 부드러운 톤으로 완화:
`--blue:#4f63d8`, `--blue-deep:#3a4694`, 그라디언트/딥블루 영역도 밝게.

## 배포 (예정)

- git으로 버전 관리 후 정적 호스팅(GitHub Pages / Netlify / Vercel 등)에 배포 예정
- 리포가 자립형이므로 이 폴더를 그대로 푸시하면 이미지 포함 정상 동작
