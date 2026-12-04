<div align="center">

# 🐾 Pet Diary Site
**React와 브라우저 IndexedDB 기반 반려동물 성장 일지 웹 애플리케이션**

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=111827)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![IndexedDB](https://img.shields.io/badge/Storage-IndexedDB-2563EB?style=flat-square)
![Recharts](https://img.shields.io/badge/Charts-Recharts-8884D8?style=flat-square)

<p><strong>📅 <code>2023.12.19</code></strong></p>

</div>

---

## 📸 실행 화면

| 메인 일지 목록 | 일지 작성 | 프로필 · 체중 그래프 |
| :---: | :---: | :---: |
| ![메인 일지 목록](screenshots/home.png) | ![일지 작성](screenshots/create.png) | ![프로필 및 체중 그래프](screenshots/chart.png) |

---

## 📌 프로젝트 소개

별도의 백엔드 서버나 외부 DB를 두지 않고, 브라우저 내장 **IndexedDB(`DiaryDB`)** 를 활용해 반려동물의 사진·일지·체중 기록을 로컬에 영속 저장하고 시각화하는 SPA(Single Page Application)입니다.

---

## 🛠 기술 스택

| 구분 | 기술 | 사용 목적 |
| :--- | :--- | :--- |
| **Frontend** | React 18, Create React App | 컴포넌트 기반 UI 및 상태 관리 |
| **Routing** | React Router v6 | 목록(`/`) · 작성(`/Create`) · 상세(`/Detail/:id`) · 수정(`/Update/:id`) 이동 |
| **Storage** | Browser IndexedDB (`DiaryDB`) | `post` / `user` 오브젝트 스토어 기반 클라이언트 데이터 영속화 |
| **Chart** | Recharts (`LineChart`) | 일지 내 날짜별 체중(`weight`) 변화 그래프 렌더링 |
| **Icons / Hosting** | Bootstrap Icons, Firebase Hosting | 상단 내비게이션 아이콘 및 정적 호스팅 설정(`firebase.json`) |

---

## ⚙️ 작동 흐름

1. **초기화 및 기본 데이터 적재 (`DBControler.jsx`, `ItemList.jsx`)**
   - 앱 실행 시 `DiaryDB`(버전 `2`)를 열어 `post`와 `user` 스토어를 생성하고, 기본 샘플 일지와 반려동물 프로필(`흰둥이`)을 적재합니다.
2. **일지 목록 조회 (`/`, `Home` → `ItemList` → `Item`)**
   - `post` 스토어에서 전체 일지를 읽어 썸네일·날짜·본문 카드 형태로 출력하고, 상위 `App.js` 상태(`post`)에도 동기화합니다.
3. **일지 작성 · 상세 · 수정 · 삭제 (`/Create`, `/Detail/:id`, `/Update/:id`)**
   - 작성/수정 화면에서 업로드한 이미지 파일은 `FileReader.readAsDataURL`을 통해 Data URL 형태로 변환되어 날짜·체중(g)·본문과 함께 `post` 스토어에 저장됩니다.
   - 상세 페이지에서는 선택한 `id`의 일지를 조회하고, 확인 창을 거쳐 삭제(`deleteIndexedDB`)할 수 있습니다.
4. **프로필 및 체중 변화 그래프 (`UserInforPop.jsx` → `WeightChart.jsx`)**
   - 상단 프로필 아이콘 클릭 시 `UserInforPop` 모달이 열리며, `post` 데이터를 날짜순 정렬(최근 30건)하여 `Recharts` 라인 차트로 시각화합니다.
   - 상단 `Settings` 버튼(`UserInforUpdatePop.jsx`)을 통해 반려동물 이름·종·생일 정보를 수정할 수 있습니다.

---

## 📂 프로젝트 구조

```text
src/
├── App.js                   # BrowserRouter 라우팅 및 user/post/팝업 상태 관리
├── DBControler.jsx          # IndexedDB(DiaryDB) 스토어 생성 및 CRUD 메서드 모음
├── ImageBlobData.js         # 기본 샘플 썸네일 이미지 데이터
├── components/
│   ├── Item.jsx             # 개별 일지 카드 컴포넌트
│   ├── ItemList.jsx         # 전체 일지 조회 및 카드 목록 렌더링
│   ├── WeightChart.jsx      # post 데이터 기반 Recharts 체중 그래프
│   ├── UserInforPop.jsx     # 프로필 정보 + 체중 그래프 팝업
│   └── UserInforUpdatePop.jsx # 반려동물 기본 정보 수정 팝업
└── pages/
    ├── Home.jsx             # 메인 목록 페이지 (/)
    ├── Create.jsx           # 새 일지 작성 페이지 (/Create)
    ├── Detail.jsx           # 일지 상세 조회·삭제 (/Detail/:id)
    └── Update.jsx           # 일지 수정 페이지 (/Update/:id)
```

---

## 🚀 실행 및 사용 방법

```bash
# 1. 패키지 설치
npm install

# 2. 개발 서버 실행
npm start
```

> Node 17 이상 환경에서 OpenSSL 관련 오류가 발생하는 경우 `NODE_OPTIONS=--openssl-legacy-provider` 설정 후 실행합니다.
