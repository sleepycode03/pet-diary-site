<div align="center">

# 🐾 Pet Diary Site
**React와 브라우저 IndexedDB 기반 반려동물 성장 일지 웹 애플리케이션**

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=111827)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![IndexedDB](https://img.shields.io/badge/Storage-IndexedDB-2563EB?style=flat-square)
![Recharts](https://img.shields.io/badge/Charts-Recharts-8884D8?style=flat-square)


<p><strong>📅 최초 개발: <code>2023.12.19</code></strong></p>

</div>

---

## 📸 실행 화면

| 메인 일지 목록 | 일지 작성 | 프로필 · 체중 그래프 |
| :---: | :---: | :---: |
| ![메인 일지 목록](screenshots/home.png) | ![일지 작성](screenshots/create.png) | ![프로필 및 체중 그래프](screenshots/chart.png) |

---

## ✨ 주요 기능

- **성장 일지 CRUD** — 일지 목록(`Home`), 작성(`Create`), 상세(`Detail`), 수정(`Update`) 및 삭제 라우팅 구현
- **클라이언트 영속 저장** — 별도 백엔드 없이 `IndexedDB(DiaryDB)`에 일지(`post`)·프로필(`user`)·이미지 Blob 데이터를 저장
- **체중 변화 시각화** — 일지에 기록된 날짜별 몸무게(`weight`)를 `Recharts` 라인 차트로 자동 정렬·표시
- **반려동물 프로필 관리** — 상단 프로필 팝업을 통한 반려동물 기본 정보 조회 및 수정

---

## 🛠 기술 스택

| 구분 | 사용 기술 |
| :--- | :--- |
| **Frontend** | React 18, React Router v6, Recharts, Bootstrap Icons |
| **Storage** | Browser IndexedDB (`window.indexedDB`, `react-indexed-db`) |
| **Deploy** | Firebase Hosting (`firebase.json`) |

---

## 📂 프로젝트 구조

```text
src/
├── App.js                   # 라우팅 및 사용자 프로필·일지 상태 관리
├── DBControler.jsx          # IndexedDB(DiaryDB) 초기화 및 CRUD 제어
├── ImageBlobData.js         # 기본 샘플 썸네일 데이터
├── components/
│   ├── Item.jsx             # 일지 카드 항목
│   ├── ItemList.jsx         # 일지 목록 렌더링
│   ├── WeightChart.jsx      # Recharts 기반 몸무게 변화 그래프
│   ├── UserInforPop.jsx     # 프로필 · 그래프 팝업
│   └── UserInforUpdatePop.jsx
└── pages/
    ├── Home.jsx
    ├── Create.jsx
    ├── Detail.jsx
    └── Update.jsx
```

---

## 🚀 실행 방법

```bash
npm install
npm start
```