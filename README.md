# Pet Diary Site (반려동물 성장 일지)

React와 브라우저 IndexedDB를 활용해 반려동물의 성장 일지와 체중 변화를 기록하고 조회할 수 있는 웹 애플리케이션입니다.

## 주요 기능

- **성장 일지 CRUD**: 일지 목록 조회(`Home`), 새 일지 작성(`Create`), 상세 조회(`Detail`), 수정(`Update`) 및 삭제
- **체중 변화 시각화**: `Recharts` 기반 체중 그래프(`WeightChart`) 제공
- **클라이언트 DB 저장**: 별도 서버 DB 없이 브라우저 `IndexedDB(DiaryDB)`에 `post` / `user` 스토어를 구성해 일지·프로필·이미지 Blob 데이터를 저장
- **반려동물 프로필 관리**: 상단 내비게이션을 통한 프로필 정보 조회 및 수정 팝업

## 기술 스택

- **Frontend**: React 18, React Router v6, Recharts, Bootstrap Icons
- **Storage**: Browser IndexedDB (`react-indexed-db`, `window.indexedDB`)
- **Deploy Config**: Firebase Hosting (`firebase.json`)

## 주요 구조

```text
src/
├── App.js                 # 라우팅 및 사용자 프로필 상태 관리
├── DBControler.jsx        # IndexedDB(DiaryDB) 초기화 및 CRUD 제어
├── ImageBlobData.js       # 기본 샘플 썸네일 데이터
├── components/
│   ├── Item.jsx           # 일지 카드 항목
│   ├── ItemList.jsx       # 일지 목록
│   ├── WeightChart.jsx    # 체중 변화 차트
│   ├── UserInforPop.jsx   # 프로필 조회 팝업
│   └── UserInforUpdatePop.jsx
└── pages/
    ├── Home.jsx
    ├── Create.jsx
    ├── Detail.jsx
    └── Update.jsx
```

## 실행 방법

```bash
npm install
npm start
```

## 실행 화면

| 메인 일지 목록 | 일지 작성 | 프로필 및 체중 그래프 |
| :---: | :---: | :---: |
| ![메인 일지 목록](screenshots/home.png) | ![일지 작성](screenshots/create.png) | ![프로필 및 체중 그래프](screenshots/chart.png) |
