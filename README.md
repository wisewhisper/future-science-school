# WiseWhisper 미래형 과학학교 — v0.59 안정화 시험판

## 목적
기존 `wisewhisper/wisewhisper.github.io` 저장소와 기존 실험 사이트를 변경하지 않고, 신규 `wisewhisper/future-science-school`에서 수업·교실·탐구 관리 기능을 개발한다. 실험 콘텐츠는 원본 URL을 참조한다. 2026-12-02 기준 원본에 이미 등록된 `integration/lab-catalog.v1.json`을 읽기 전용으로 이용한다.

## 실행
압축을 풀고 `index.html`을 브라우저에서 연다. 3D 교실과 온라인 실험은 위 공개 주소로 접속한다. 온라인 실험 실행과 목록 갱신에는 인터넷이 필요하다.

## GitHub Pages

- 3D 중앙 로비 https://wisewhisper.github.io/future-science-school/ (접속 즉시 이동)
- 학교 안내 및 실험 목록 https://wisewhisper.github.io/future-science-school/overview.html
- Pages 배포 소스는 `main` 브랜치 루트이며 `.nojekyll`을 유지한다.

## 구성

- `index.html` 3D 중앙 로비 진입점
- `overview.html` 학교 안내와 온라인 실험 목록
- `classroom/index.html` 3D 중앙 로비, 과학 교실, 전자칠판, 교사용 수업 관리
- `classroom/assets/` 교실 캐릭터 데이터
- `notes/`, `textbooks/`, `student/` 비주얼수업노트, 교과서, 학생 탐구 화면
- `integration/lab-bridge.js` 기존 온라인 실험실 연결
- `updates/latest.json` Windows 실행기 업데이트 목록

중앙 로비의 개인 학습실 문 또는 메뉴에서 은파호수 비밀 연구실을 연다. 정상파 미션, 물결 간섭, RGB 조명, 호수 창문, 탐구 노트와 발견의 벽을 이용할 수 있다. 설정과 기록은 사용한 브라우저에 저장된다. 같은 브라우저로 다시 방문하면 이어서 볼 수 있다.

학생 화면의 로컬 기록은 브라우저에서 사용할 수 있다. 학생과 교사 간 실시간 공유에는 별도 서버와 인증이 필요하다.

두 GitHub 저장소는 코드 관리 단위로 독립적이다. 동일한 `wisewhisper.github.io` 도메인 하위 경로로 Pages를 배포하면 브라우저 origin은 동일하다. 따라서 저장소 분리만으로 개인정보 보안이나 저장 데이터 격리가 보장되지 않는다. 학생 개인정보, 보고서, 비밀키 등을 공개 정적 저장소에 올리지 않는다. 향후 서비스의 저장 키는 별도 네임스페이스를 사용하고 서버 인증·권한 검증을 도입한다. 다른 origin이 필요한 경우 별도 도메인 검토.
