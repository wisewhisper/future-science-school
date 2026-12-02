# WiseWhisper 미래형 과학학교 — 독립 저장소 초기 배포판

## 목적
기존 `wisewhisper/wisewhisper.github.io` 저장소와 기존 실험 사이트를 변경하지 않고, 신규 `wisewhisper/future-science-school`에서 수업·교실·탐구 관리 기능을 개발한다. 실험 콘텐츠는 원본 URL을 참조한다. 2026-12-02 기준 원본에 이미 등록된 `integration/lab-catalog.v1.json`을 읽기 전용으로 이용한다.

## 실행
압축을 풀고 `index.html`을 브라우저에서 연다. 로비와 내장된 저장 목록은 로컬에서 사용 가능하지만 원본 실험 실행 및 목록 갱신은 인터넷 필요. iframe 로딩 실패 시 새 탭으로 실행한다.

## GitHub 최초 배포
1. https://github.com/new 에 로그인한 계정 `wisewhisper`로 접속. Repository name: `future-science-school`. 공개 교육 사이트로 운영하기로 결정한 경우 Public 선택. Add a README 활성화 후 생성(기본 브랜치 main).
2. 저장소의 `Add file > Upload files`에서 이 압축 파일을 **풀어 나온 내용물**을 루트에 업로드한다. ZIP 자체 또는 상위 폴더만 업로드하지 않는다. `index.html`, `integration/`, `classroom/`, `tools/`, `docs/`, `tests/`, `.nojekyll`, `README.md` 등이 루트에 위치하도록 한다. README 교체 및 숨김 파일 업로드는 필요시 Git CLI 사용.
3. Settings > Pages > Build and deployment > Source: Deploy from a branch > main > /(root) > Save. 예상 주소 https://wisewhisper.github.io/future-science-school/ (실제 배포 완료 전 미확인).
4. `index.html`, 실험 목록, 기존 원본 직접 연결, 복귀, `classroom/index.html` 안내, 적용 도구 경로를 실제 Pages에서 확인한다.

## 구조 및 원칙
- `index.html` 초기 로비 (3D 교실 아님)
- `integration/lab-bridge.js` 이전 단계 검증된 연결 모듈, 저장 목록 109개 포함, 수동 갱신 지원
- `classroom/index.html` 이전 대기 안내
- `tools/apply-classroom.html` 기존 HTML 연결 기능 삽입 도구 (로컬 처리)
- `docs/STAGE02.md` 이전 작업 이력
- `tests/validate.py` 파일·목록 구조 검증
- `WORK_STATUS.md` 현재 재개 기준
- `.nojekyll` 정적 파일 그대로 배포

두 GitHub 저장소는 코드 관리 단위로 독립적이다. 동일한 `wisewhisper.github.io` 도메인 하위 경로로 Pages를 배포하면 브라우저 origin은 동일하다. 따라서 저장소 분리만으로 개인정보 보안이나 저장 데이터 격리가 보장되지 않는다. 학생 개인정보, 보고서, 비밀키 등을 공개 정적 저장소에 올리지 않는다. 향후 서비스의 저장 키는 별도 네임스페이스를 사용하고 서버 인증·권한 검증을 도입한다. 다른 origin이 필요한 경우 별도 도메인 검토.

## 다음 작업
초기 파일 반영 및 Pages 확인 후 최신 v0.38 원본 및 자산 확보. 원본을 보존하며 교실/전자칠판/문에서 공통 연결 모듈 호출을 연결하고, 실제 브라우저에서 원본 실험 실행과 복귀 검사. 현재는 3D 교실 이전 미완료.
