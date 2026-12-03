## v0.59 3D 캐릭터 걷기 개선 (2026-12-03)

- 플레이어, 로비·시설의 자동 이동 캐릭터, 공동 접속 캐릭터가 실제 이동 거리에 맞춰 두 발을 번갈아 디딘다. 앞·뒤·옆 스프라이트에 다리 움직임과 발바닥 높이를 적용하고 방향 전환과 정지의 자세 변화를 완화했다.
- 독립 실행 검사에서 키보드 직진·가로 이동, 바닥 클릭 경로, NPC 이동과 정지의 보폭 동기화를 확인했다. 급격한 90도 입력 변경에서 첫 발 위치 변화 폭을 줄였다.
- Mesa EGL/GLES에서 셰이더 컴파일과 정면·측면 렌더링을 검사했다. 공개 테스트 브라우저는 WebGL 제한으로 2D 대체 화면이 열려, 학교 전자칠판의 3D 동작은 현장에서 확인해야 한다.

## v0.59 정식 출시 전 점검 및 웹 수정 (2026-12-03)

- 공개 Pages 로비와 버전 JSON에서 v0.59 응답 확인. Chrome에서 WebGL 비지원 상태의 2D 화면 및 온라인 실험실·독립 전자칠판·교과서·노트·학생 탐구·학교 안내 연결 확인.
- 독립 전자칠판에서 평균 속도 실행, 확대·복원 후 실험 상태 유지, 순차 시연의 다음 실험 및 전환 정지 확인. 교실에 내장된 3D 전자칠판과 실제 장비 검사는 별도.
- WebGL을 찾지 못한 경우와 첫 3D 장면을 그리기 전 교실 스크립트 오류가 발생한 경우 2D 대체 화면을 표시한다. 3D 연결 중단 후에는 렌더링을 멈춘다. 학교 안내의 오래된 버전 표기를 제거하고 평가 후 재제출 안내를 실제 서버 동작에 맞췄다. 교과서·노트·학생 화면에 중앙 로비 복귀 링크를 추가했다. 익명 번호가 빈 학생 기록은 개인 초안으로 내려받으며, 교사 제출용 파일에는 익명 번호가 필요하다고 안내한다. 학생 기록을 필드별로 저장해 두 탭에서 서로 다른 항목을 편집할 때의 덮어쓰기를 방지한다. 기존 기록은 읽어 이어서 작성할 수 있다.
- GitHub Release v0.46 자산 실제 다운로드와 Windows 업데이트 목록의 크기 및 SHA-256 일치 확인. v0.59 공개 릴리스와 해당 자산은 미등록. Windows 온라인 업데이트는 v0.46이며, 신규 설치·복구와 기존 자료 보존은 실제 Windows에서 검사 필요.
- v0.59 웹 ZIP과 공개 저장소는 사용 경로가 다르다. 공개 사이트의 독립 전자칠판과 학교 안내는 기존 공개 저장소에서 제공한다. 웹 업로드 ZIP만 별도 HTTP 서버에 올릴 경우 두 부가 페이지가 포함되지 않는다.
- 별도 서버 수정판은 UTF-8로 데이터를 다시 읽고 파일 저장 완료 후에만 메모리에 반영한다. 로컬 HTTP 교사 1명·학생 29명, 약 40초 동안 상태 요청 5,460건을 처리했다. 저장 실패 시 네 가지 변경이 디스크·메모리에 남지 않았으며 재시작 후 기존 한글 기록이 복원됐다. 학교망에서는 재접속 제한과 프록시 환경을 확인해야 한다.
- 별도 Release 검증기는 Python 최적화 모드에서도 크기·SHA-256·필수 파일·버전을 검사하도록 수정했다. 온라인 업데이트 활성화는 Windows 실기기 확인 후 판단한다.
- v1.00 출시 보류. 학교 전자칠판의 정상 3D 동작, PDF 렌더링·영구 저장, QR 실기기, Windows 설치·복구, 학교 HTTPS 다기기 접속, 비공개 저장소 이전이 남아 있다.

# 미래형 과학학교 — 독립 저장소 초기 파일 반영
2026-12-02

- 신규 공개 저장소 wisewhisper/future-science-school, main, 관리/쓰기 권한 확인. 초기 로비, 109개 원본 링크, 실험 연결 모듈, 교실 적용 도구, 검증 코드 포함.
- 원본 실험 저장소는 이번 작업에서 수정하지 않음. 공통 목록 https://wisewhisper.github.io/integration/lab-catalog.v1.json 읽기 전용 참조.
- 내장 스냅샷 109개 고유 ID와 원본 공통 목록 URL 의미 일치 확인. 스냅샷 및 적용 도구의 주소/검색어를 원본 목록 표기로 통일.
- 기존 v0.38 교실 HTML 및 자산은 아직 이전되지 않음. classroom/index.html은 안내 화면.
- GitHub Pages 설정 및 실제 공개 URL 동작은 별도로 확인해야 함. 현재 연결 도구로 Pages 활성화 불가.
- 실험 콘텐츠는 복제하지 않음. 개인정보/비밀키 공개 저장소 금지. Pages가 동일 origin을 사용하므로 저장소 분리만으로 브라우저 데이터 격리는 보장되지 않음.

## 다음 작업
1. Settings > Pages에서 main / (root) 배포 및 접속 확인.
2. 최신 v0.38 원본 ZIP 또는 HTML 확보, 기존 교실 보존 이전.
3. 전자칠판 및 출입문에 WWLabBridge 연결, 실제 실험 실행/복귀 검증.

## 전자칠판 독립 시험판 추가
- smartboard/index.html 추가 (commit f568bd90c1b596e8bc27cc828279e0af0aed7330), 로비 연결 (b687e4080a4ae923a4285f90d961a4cfb935928e).
- 실험 79, 공식 5, 안전 1 = 85개 검색/분류 및 원본 iframe 실행, 원본 새 탭, 확대 복원(동일 iframe), 종료(iframe 제거), 로비 복귀 구현.
- 저장소 재조회 및 경로/기능 구조 정적 확인. 실제 브라우저/모바일/외부 iframe 실행, 독립 에이전트 검증은 미실시. Pages 공개 URL 조회 실패(도구 접근 불가), 활성화 여부 미확인.
- v0.38 원본 및 자산은 여전히 필요. 본 시험판은 실제 3D 전자칠판에 연결된 것이 아님. 다음: Pages 설정 및 접속 확인, v0.38 원본 확보 후 실제 교실에 모듈 통합, 실험/복귀 및 상태 검증. 자동 시연 및 원격 통신은 후속.

## 자동 순차 시연 시험판 v0.1
- smartboard/index.html commit dc53a53ad40a9ec62f63e41a2a3d374c37c1b912. 기존 원본 실험 저장소 변경 없음.
- 회전 운동과 관성모멘트 → 공기 저항과 종단 속력 → 상대 운동. 세 원본 HTML의 시작/정지 버튼 ID 및 핸들러 확인. 동일 origin 및 예상 경로 검증 후 시작 버튼 실행, 시작/정지 버튼 상태 확인. 자동 전환 기본 20초, 15/30/60초 선택 가능, 한 회차만 실행.
- 로딩 12초 초과, 경로/권한/버튼 상태 불일치 시 자동 전환 중단. 수동 선택, 종료, 목록 갱신 시 자동 전환 취소. 자동 전환 정지는 현재 물리 시뮬레이션을 멈추지 않음.
- 저장소에서 다시 읽은 실제 JS를 모의 DOM 및 가상 타이머로 실행하여 첫 화면, 시작 상태 확인, 시간 전환, 수동 다음, 마지막 종료, 취소 후 늦은 로딩 무시, 시작 실패 중단, 로딩 시간 초과, 종료 시 iframe 제거 9항목 통과. 브라우저/실제 원본 실행 및 독립 에이전트 검증 아님.
- Pages 공개 주소를 열었으나 접속 여부 확인 불가. v0.38 교실 원본 바이트 미확보; 실제 3D 교실 내 전자칠판 통합 미완료.
- 다음 작업: Pages 활성화/실제 브라우저에서 3개 자동 시작 및 시연 검사, v0.38 원본 확보 후 연결, 검증된 실험별 어댑터 확대. 자동 실행이 미확인된 실험은 수동만 제공.

## v0.39 실제 교실 연결판 — 로컬 제작 완료 (2026-12-02)
- 사용자가 첨부한 v0.38 ZIP 원본 확보. HTML+상태 문서이며 서버 소스 없음. 원본 교실에 공통 목록 검색/갱신/실행 메뉴를 직접 통합. 자유 탐구 109개 및 기존 3D 전자칠판 표시 85개. 기존 수업 관리, 내장 3종 자동 순환, 캐릭터 및 이동 코드 유지. 온라인 3종 자동 시연은 독립 시험판 유지.
- 원본 공통 목록 ID 및 URL 정규화 비교 일치. 21개 캐릭터 데이터 무손실 분리. Node 문법 검사, Chromium 분리 모듈 검사 11항목 통과(3D와 칠판 렌더링은 모의). 전체 브라우저 WebGL 제한으로 실제 3D, 외부 실험, 모바일 실기기 및 Pages 실행 미검증.
- 산출물: science_lounge_v39_integrated.html, future_science_school_v39_classroom_deploy.zip, WORK_STATUS_v39_integrated.md (사용자에게 다운로드 제공). ZIP의 classroom/index.html 및 classroom/assets/characters-1.js, characters-2.js를 신규 저장소에 업로드해야 함. 현재 GitHub 연결로 컨테이너의 대용량 자산을 직접 전송하지 못하여 교실 파일 배포 미완료. 현재 저장소의 classroom/index.html은 이전 안내판으로 유지.
- 다음: 위 3개 경로 업로드 후 루트 로비 교실 입장 문구 수정, Pages 실제 접속 및 실험 조작/복귀/확대 검사. 학생 /api 기능은 별도 서버 필요. 기존 온라인 실험 원본 저장소 변경 없음.

## v0.40 실제 교실 자동 시연 통합 — 로컬 제작
- v0.39 원본 부분 수정. 기존 109개 목록, 85개 칠판 자료, 3D 공간/캐릭터/수업 관리/판서/4단 확대/내장 자동 시연 코드 유지.
- 실제 교실 전자칠판 content38/boardAutoFrame에 온라인 자동 시연 3종(회전 운동, 공기 저항, 상대 운동) 선택 및 15/20/30/60초 전환 간격, 다음 실험, 자동 전환 정지, 실패 시 중단 연결. 동일 출처 Pages에서만 자동 시작, 단일 HTML에서는 온라인 수동 실행 유지. 시작 버튼 상태 확인은 운동 실측이 아님.
- 신규 모듈 Node 모의 DOM 및 타이머 12항목 통과, 단일판/분리판 JS 문법 및 이미지 데이터 동일성, ZIP 무결성 확인. 실제 3D/Pages/원본 iframe/모바일/독립 에이전트 미검증.
- 산출물 science_lounge_v40_integrated.html, future_science_school_v40_classroom_deploy.zip, WORK_STATUS_v40_integrated.md. 저장소 classroom/index.html은 여전히 안내 화면임을 재조회 확인. 대용량 파일 업로드 및 실제 Pages 배포 미완료. 이전 v0.39 대신 v0.40 ZIP의 classroom 폴더 업로드 필요. 기존 실험 저장소 변경 없음.
- 다음: Pages 배포 및 원본 자동 시연 실기 검증, 이후 교사용 수업 계획 다중 저장·시연 순서 구성.

## v0.41 교사용 수업 계획 보관함 — 로컬 제작
- v0.40 단일판/분리판 부분 수정, 기존 교실·전자칠판·실험 기능 코드 및 캐릭터 자산 유지. 최대 30개 수업 로컬 관리, 새 수업/불러오기/복제/삭제, JSON 백업 및 추가 가져오기. 수업별 최대 20개 실험의 순서, 5~300초 개별 전환 시간 및 현재 선택 위치 저장. 기존 동일 출처 단일 계획 이관. 복제 시 관찰·평가 메모 제외.
- 수업 진행 메뉴에서 저장 순서 수동 실행 및 지원 3종 동일 출처 자동 실행(개별 간격). 서버 동기화 없음. 실제 저장소/브라우저별 데이터 이전은 JSON 활용.
- Node 모의 저장·실행 13항목 통과. Chromium 분리 UI의 추가/시간/순서/모의 저장/복제/390px 가로폭 검사 통과. 전체 문법, 21개 내장 데이터 동일성 및 자산, ZIP 검사 통과. 실제 페이지 접근 차단으로 실제 브라우저 저장 지속성/JSON 다운로드/3D/실험/Pages/독립 에이전트 검증 미실시.
- 산출물 science_lounge_v41_integrated.html, future_science_school_v41_classroom_deploy.zip, WORK_STATUS_v41_integrated.md. 실제 교실 파일과 자산 업로드 미완료. 기존 온라인 실험 저장소 변경 없음. 다음: 실제 배포·저장 검증, 학생 QR 참여 및 수업 배정(별도 서버 필요).

## v0.42 학생 QR 참여·개별 탐구 — 로컬 제작
- v0.41 실제 교실에 학생 참여 메뉴 추가. 최대 20개 배정 실험, 수업 제목·목표만 포함한 공개 링크 및 로컬 QR 생성, 배정 JSON 저장. 참여 코드는 인증 수단 아님. 교사 메모·평가 제외.
- 신규 student/index.html: QR 링크 또는 배정 JSON 해석, 지정 실험 원본 실행 및 복귀, 익명 번호, 예측·관찰·결론 로컬 기록, 보고서 JSON 다운로드. 자동 제출/실시간 참여 명단/교사 호출 미구현. 기존 /api/ 코드는 유지, 서버 원본 없음.
- Chromium 분리 UI 및 QR 이미지 복호화 8항목 통과(원본 실험은 모의 응답). JS 문법, 이미지 21개 및 분리 자산 동일성, ZIP 무결성 통과. 전체 3D, 실제 Pages QR 접속/외부 원본 실행, 로컬 저장 지속성, 모바일 실기기 및 독립 검증 미실시.
- 파일 science_lounge_v42_integrated.html, science_student_v42.html, future_science_school_v42_classroom_deploy.zip, WORK_STATUS_v42_integrated.md. 배포판 classroom/ 및 student/ 업로드 필요. 기존 실험 저장소 변경 없음. 다음: 실제 배포/QR 접속, 교사용 보고서 일괄 가져오기 및 집계, 인증 서버 연계.

## v0.43 교과서 PDF 보관함 — 로컬 제작
- v0.42 실제 교실 수업 관리 > 교과서 PDF 탭 추가. 과목 16개 및 기타, 제목·출판사·교육과정 등록·수정, 필터·메타데이터 검색, 원본 PDF Blob 및 메타데이터 IndexedDB 트랜잭션 저장/삭제, 기본 브라우저 PDF 열람 및 사본 저장. 앱 제한 50권·권당 100 MiB·총 500 MiB, 브라우저 한도 별도. 원본 PDF 외부 전송 없음. 실제 교과서 미제공.
- Chromium 분리 UI 모의 IndexedDB 검사: 등록/재진입/필터·검색/수정/Blob 창 연결·닫기/원본 PDF 다운로드 바이트 일치/비PDF 거절/390px 가로폭/삭제 통과. 로컬 주소 접근 차단으로 실제 IndexedDB 영구 저장, 내장 PDF 화면 렌더링, 전체 3D/실기기/독립 검증 미실시. 전체 JS 문법, 이전 버전 역패치 정확 일치, 학생 페이지와 캐릭터 자산 동일, ZIP 무결성 확인.
- 파일 science_lounge_v43_integrated.html, science_textbook_v43.html, future_science_school_v43_classroom_deploy.zip, WORK_STATUS_v43_integrated.md. 신규 저장소 실제 교실 및 학생/교과서 페이지 업로드 미완료. 기존 온라인 실험 저장소 수정 없음. 다음 v0.44 PDF.js 페이지별 뷰어·판서 및 확대 복원, 실제 저장과 열람 우선 확인. 목차/본문 검색·수업노트·실험 연결은 후속.

## v0.44 로비 상하좌우 시점·칠판 판서 개선·PDF 전용 뷰어 — 로컬 제작
- v0.43 부분 수정: 중앙 로비 및 실외 공간 마우스/터치 상하좌우 시점 회전, 상하 pitch 범위 제한, 좌우 360도, 4방향 버튼 및 초기화. 휠/핀치 확대·축소와 바닥 이동/WASD 유지.
- 기존 교실 판서 모드에 바로 사용할 색상 선택, 펜/부분 지우개, 이전 작업 취소, 전체 지우기 및 취소 추가. 원본 실험/자료는 지우지 않음. 현재 자료 판서는 자료 변경 시 초기화.
- PDF 보관함 전용 열람 창에 페이지 이동/확대·폭 맞춤/페이지별 판서(펜·형광펜·지우개·취소) 추가. 선택적 PDF.js 4.10.38 CDN 로딩, 실패 시 기본 PDF 열람·원본 저장. PDF 원본은 브라우저에서 처리하며 공개 저장소에 미업로드. 열람 세션 종료 시 판서 소멸.
- 실제 카메라 함수 분리 검사 및 Chromium 칠판 canvas 색상·부분 지우기·취소·전체 지우기 복원 검사 통과. PDF.js 모의 엔진으로 페이지별 판서·페이지 전환·확대 복원·모바일 창 폭·종료 검사 통과. 전체 JS 문법, 21개 이미지 및 분리 자산/학생 페이지 동일성, ZIP 무결성 확인. 실제 3D, CDN 접근/PDF 렌더, IndexedDB 영구 저장, 실기기, 독립 검증 미완료.
- 산출물 science_lounge_v44_integrated.html, science_textbook_v44.html, future_science_school_v44_classroom_deploy.zip, WORK_STATUS_v44_integrated.md. 신규 저장소 실제 교실 배포 미완료, 기존 실험 저장소 수정 없음. 다음: 실제 실행 검증, v0.45 목차/본문 검색, 비주얼수업노트 연결.

## v0.45 Windows 실행기 및 업데이트 배포 체계 — 로컬 시험판 제작
- Windows PowerShell 5.1 기반 설치/실행기와 루프백 TCP 정적 서버 코드 제작. 설치 시 사용자 LocalAppData 하위에 프로그램 설치 및 바탕화면 .lnk 생성, 고정 주소 http://127.0.0.1:17845/classroom/index.html 실행 설계. 관리자 권한 요청 없음. 교실 콘텐츠는 기존 v0.44 그대로 포함(별도 릴리스 버전 0.45).
- 실행 시 updates/latest.json 조회, 활성화된 상위 버전의 지정 GitHub Release ZIP만 다운로드, 길이/SHA-256/허용 경로/필수 파일/버전 검사 후 임시 폴더 교체, 기존 버전 백업/복구, 오류 시 기존 설치 실행. 설치 패키지에는 초기 ZIP 포함. 교실 탭을 닫은 뒤 업데이트하도록 확인 처리. 실제 Windows 설치, PowerShell 및 C# 실행, 온라인 다운로드/복구 검증 미실시. ZIP 검사 및 v0.44 핵심 파일 5개 바이트 동일성 검사 통과. 독립 에이전트 검증 미실시.
- 로컬 고정 origin에서 동일 브라우저 프로필의 IndexedDB/localStorage 유지 설계; 기존 file://와 Pages 자료 자동 이전 없음. 로컬 서버는 PC에만 바인딩, QR 학생 원격 접속 및 외부 실험 자동 시작은 Pages/별도 서버 필요. 판서 영구 저장은 기존 미구현 상태.
- 공개 저장소 updates/latest.json 최초 생성 commit a36381d63e36bacaa7d3c26aed46c7b0af3718c6, enabled:false 유지. 현재 온라인 릴리스 자산 미등록. 릴리스 자산 업로드·검증 후에만 활성화. 기존 온라인 과학 실험실 저장소 변경 없음.
- 산출물 WiseWhisper_Windows_AutoUpdate_v45.zip 및 WiseWhisper_v45_GitHub_release_kit.zip. 릴리스 asset science-school-v0.45.zip 크기 28146757, SHA-256 865cb3902af1f15e60f09ab8a2477628d7293ce5a6d6a6800e2eafcd9d54e28e.
- 다음: Windows 실제 설치 및 1회 재실행 확인, GitHub Release 등록 및 목록 활성화, 실제 상위 버전 다운로드/오류/복구 검사. 이후 v0.46 교과서 목차·본문 검색. 기존 웹 교실 배포도 아직 미완료.

## v0.46 교과서 목차·본문 검색 — 로컬 제작
- v0.44 교실 콘텐츠와 v0.45 릴리스 실제 원본 부분 수정. PDF 내장 중첩 목차 및 내부 목적지 이동, 한국어 NFKC·공백 보정 검색, 문맥/페이지별 결과, 검색 취소, 빈 텍스트/오류 표시 추가. PDF 데이터와 검색 캐시는 브라우저 내부 처리, DB 구조 변경 없음. 내장 목차 없는 PDF는 본문·페이지 탐색, OCR 미지원. 검사 1000쪽/페이지 20만 문자, 결과 100쪽 표시, 목차 500항목/20단계 제한 표시.
- Chromium 모의 PDF 엔진으로 중첩 목차, 이름 목적지, 외부 링크 차단, 검색/결과 이동/없음/취소, 텍스트 없는 페이지, 기존 판서 유지, 모바일 폭/닫기 검사 통과. 전체 JS 문법, 이전 원본 역패치 및 자산/학생 페이지 동일성, ZIP 해시 확인. 실제 PDF.js/교과서/전체 3D/Windows/저장 지속성/실기기/독립 검증 미실시.
- science_lounge_v46_integrated.html, science_textbook_v46.html, science-school-v0.46.zip, WiseWhisper_v46_GitHub_release_kit.zip, WORK_STATUS_v46_integrated.md 제작. 릴리스 ZIP 28151245 bytes, SHA256 684fe885f94df2fbfea2c2bee692936862864493eec1757e7b42110d7e54045c. 릴리스 자산 업로드 수단 없음; 공개 검증 후에만 latest.json 활성화. 현재 목록 비활성 유지. 원본 과학 실험 저장소 변경 없음.
- 다음: 실제 PDF 및 Windows 설치/업데이트 검증, v0.47 비주얼수업노트 등록·관리.

## 2026-12-03 배포 현황 및 v0.47–0.49
- v0.47 웹: 3D 중앙 로비 기본 진입, 교실/캐릭터 자산/학생용/교과서/노트 페이지 업로드 확인. Windows 업데이트 목록은 v0.46 활성화 상태(실제 Release 자산 다운로드 미검증).
- v0.48: 단원별 교과서 PDF 쪽·노트 페이지·관련 실험 최대 10개 연결, 최대 100개 단원, 수정·삭제·검색. 기존 자료 ID만 보존. GitHub 교실 commit 2b6c1d104449d650c5b4c81ceb34280335949c6c. 분리 Chromium 모의 저장 검사. 실제 저장 지속성/3D 미검증.
- 온라인 과학실험실 홈에 미래형 과학학교 로비 입장 탭 추가: wisewhisper/wisewhisper.github.io commit b0dfe0f9be965c7e8fcace617f1ca5ba7f82271e. 기존 109개 카드 및 원본 코드 보존.
- v0.49: 기존 수업 계획 보관함에 단원 연결 기반 새 50분 수업(5/12/18/10/5분), 편집 가능한 일반 탐구 목표/질문, 자료 ID 및 실험 순서 복사. 이전 계획 유지. 단계별 경과 시간/남은 시간/초과 표시, 시작/일시정지/재개/초기화, 이전/다음 단계. 실험 선택 및 자동 시연 시 단계 동기화. 교실 나갈 때 일시정지, 수업 전환·새로고침 시 시간 초기화. PDF 뷰어/이미지 칠판/기존 실험 목록 재사용.
- 검사: JS 문법, ZIP 무결성, v0.48 이외 자산 동일성. 분리 Chromium 모의 저장/자료 모듈로 새 계획/50분 합계/기존 보존/실험 순서/저장/단계별 시간/일시정지/PDF·노트 열기 요청/390px 화면/수업 전환 초기화 통과. 실제 3D 파일 접근 차단, PDF 원본 렌더링/IndexedDB 및 localStorage 실제 지속성/실기기/독립 에이전트 검증 미실시.
- GitHub 교실 commit 671b1ee28657ab0a78c25912d9f39bb9e29c1493, version marker commit 98d97fdf0544655db6259694a4dda33da1d299d8. 모듈 원본과 원격 FNV 일치, 기존 원격 v0.48 소스에 부분 수정. 공개 Pages 주소 접근 불가로 배포 실행 미확인. Windows 업데이트 목록 변경하지 않음. 
- 산출물 science_lounge_v49_integrated.html, future_science_school_v49_web_upload.zip, v49_lesson_test.png, WORK_STATUS_v49_integrated.md. 로컬 ZIP 28168963 bytes, SHA256 2864f46cbea95d6c1b33b9a4cdf4b5e1185f971279e8dc48b1551a1b22fb2ac9. 로컬 v0.48과 원격 v0.48 원본에 일부 차이가 있으므로 별도 ZIP 전체 일치 미주장.
- 다음 v0.50: 학생별 학습 자료 배정. 로컬 PDF/노트 공유 시 저작권 및 개인정보 보호, 기존 공개 QR에 원본 파일·학생 개인정보 삽입 금지. 실제 Pages/Windows 릴리스 검증 우선 병행.

## v0.50 학생별·모둠별 학습 자료 배정 — 2026-12-03
- 기존 학생 참여 탭에 개별 배정 UI 추가. 현재 수업 큐에서 실험 선택, 공개 탐구 과제 160자·참고자료 안내 80자 지정, 교사용 구분 40자 및 배정 최대 100건 localStorage 보관. 별도 코드/QR/링크/JSON, 재열기 및 보관함 삭제. 교사 구분은 공개 payload 미포함. QR 용량 초과 시 링크/JSON 안내. 삭제해도 기존 링크 무효화되지 않음. 원본 PDF·노트 및 개인정보를 공개 링크에 넣지 않음.
- 학생 페이지 v1 배정 호환, v2 과제·참고자료 표시, 예측/관찰/결론 작성 완료 개수 표시(내용 평가 아님), 기존 보고서 format/version 1 및 assignment.v=2. 개인 배정 링크·프로필 사용 필요. 인증, 자동 제출, 교사 실시간 완료 확인 미구현.
- 검사: JS 문법, ZIP 무결성, 기존 자산/교과서/노트 페이지 바이트 동일. Chromium 분리 교사 UI 및 실제 학생 HTML에 모의 localStorage 연결하여 개별 선택·QR 표시·재열기·교사용 구분 미포함·과제/참고자료·기록 진행률·재진입·보고서 JSON·v1 호환·범위·390px 교사 폭 통과. 실제 웹 주소 접근 차단, 실험 렌더/3D/저장 지속성/실기기 QR 스캔/Windows/독립 에이전트 미검증.
- GitHub 학생 commit e8840491042ea82efd833c1c3d85b7d8422d0d9a, 교실 commit a00a17518ae7fc41f42459e70bdbc99f0b8d654d, 버전 commit ebeb2bf4254838768b26d34338bc7a89b51ed04b. 재조회 v0.50 확인. 신규 모듈 로컬/원격 FNV 일치. 로컬과 원격의 이전 원본 차이 보존(전체 파일 동일성 미주장). Pages 실제 공개 실행 확인 불가. Windows manifest v0.46 유지, v0.50 Release 미등록.
- 파일 science_lounge_v50_integrated.html, science_student_v50.html, future_science_school_v50_web_upload.zip (28171127 bytes, SHA256 795a33de3cbf067511af6713c780015c0bf0eddd485939c4b840bd0b729efc02), WORK_STATUS_v50_integrated.md, v50_teacher_test.png, v50_student_test.png.
- 다음 v0.51 3D 과학 도서관: 등록된 교과서·수업노트·단원 연결 탐색. v0.52 학생 보고서 v1/v2 검증·수집·중복 처리. 공개 웹 및 Windows 배포 실제 검증 병행.

## v0.51 3D 과학 도서관
- 기존 v0.50 교실 원본 부분 수정. 중앙 로비 후면 포털 및 상단 과학 도서관 입장 버튼, 공간 이동·음성 안내 연결. 독립 3D 공간에 교과서/수업노트/단원별 탐구 서가, 검색대, 열람 테이블, 장애물 및 로비 복귀 지점 구성. 기존 캐릭터/공간 보존.
- 기존 기기의 교과서·수업노트·단원 연결을 읽기 전용으로 탐색. 자료 종류·과목·제목·단원 검색, 연결 PDF 쪽/노트 페이지 열기, 실험 실행/이전 장소 복귀. 원본 공유·복제 없음. 안내 모드 학생 자유 탐구 제한 유지.
- 검증: Node 문법, ZIP 무결성, 기존 자산/학생/교과서/노트 파일 동일. 분리 Chromium 모의 DB/뷰어 검사에서 3종 자료, 필터, 검색, 지정 페이지 요청, 누락 실험 비활성화, 실험 실행 요청, 390px 폭 통과. 전체 3D 브라우저 접속 ERR_BLOCKED_BY_ADMINISTRATOR. 실제 이동/충돌/화면 품질/저장 지속성/PDF 렌더/실기기/독립 에이전트 미검증.
- 교실 commit 646e049c1a84a39063e7728f476822d41c6fb668, 원격 blob bfcf2eabea31d1214254802102f7ce36584e41d2, 신규 모듈 FNV 2887948596 로컬/원격 일치. app-version v0.51 commit 3ec1be0cfe89ab8d214bde297396058990e1eb4e. 전체 로컬/원격 동일성 미주장. Pages 실제 공개 실행 미확인; Windows 업데이트 v0.46 유지.
- 파일 science_lounge_v51_integrated.html, future_science_school_v51_web_upload.zip (28173122 bytes, SHA256 c60a5e6a5d70f2485eca47fbc0f7f7795daa0ec47fe53de2cd218aab309a43e3), v51_library_test.png, WORK_STATUS_v51_integrated.md.
- 다음 v0.52 탐구 보고서 수집·평가: v1/v2 JSON 검증 및 중복 처리, 배정 코드 매칭, 로컬 평가 및 내보내기. 실제 자동 제출 서버 별도.

## v0.52 탐구 보고서 수집·교사 평가 — 2026-12-03
- 기존 수업 관리의 평가 탭에 학생 보고서 JSON 일괄 가져오기(1~50개, 파일당 300KB), v1/v2 배정 검증·실험 식별자와 순서 비교, 배정 코드+학생 구분 중복 거절 및 평가 보존, 등록 배정 내용 비교, 검색/열람/삭제 추가. 최대 200건 또는 직렬화 2.5MB localStorage 보관. 4개 평가 항목 각 0~5점, 총 20점, 교사 피드백. CSV 수식 인젝션 완화 및 전체 JSON 내보내기. 백업 자동 복원, 서버 자동 제출, 신원 인증 미구현.
- 활성 네트워크 비(非)교사 모드의 보고서 UI 진입 제한, 오프라인 로그인 보호 부재 및 브라우저 프로필 공유 주의 안내. 개인정보·실제 보고서·점수는 GitHub에 업로드하지 않음. 동일 origin 스크립트와 공유 프로필에 저장될 수 있으므로 실제 성적 사용 전 보안·백업 체계 별도 필요.
- 실제 로컬 v0.51 원본에서 부분 수정. JS 문법, ZIP 무결성, 기타 ZIP 항목 바이트 동일. Chromium 분리 화면 모의 localStorage/다운로드: v1/v2, 잘못된 실험 키 거절, 중복 점수 보존, 배정 매칭, 점수 20/20, CSV 수식 방지, JSON 백업, 검색, 390px 폭, 학생 모드 UI 제한 통과. 실제 3D, PDF, 저장 지속성, 실기기, 독립 에이전트 미검증. Pages app-version.json 및 classroom 공개 주소 접근 실패(게시 중단 판정 아님).
- GitHub 교실 commit 96bc8a9d8415c5b7453234481c10a3e717326f81, blob 097d6396b48fde7a120c41b896fed66a83337f08, 신규 모듈 FNV 3152329296 로컬/원격 일치. app-version v0.52 commit 5c72aeb56082362c4603c8264920ef88a82c157b. 기존 로컬/원격 원본 차이 보존. Windows 업데이트 목록 변경 없음(v0.46 기존 유지).
- 산출물 science_lounge_v52_integrated.html, future_science_school_v52_web_upload.zip (28175523 bytes, SHA256 d207524b41d3b41dd04a825c082c0a75712621e03cecf1ef35394cf9a7c8482e), v52_report_test.png, WORK_STATUS_v52_integrated.md.
- 공개 저장소 유지. 이후 v0.53 교과서 기반 AI 지원(로컬 검색과 실제 AI 구분, 키·교과서 외부 전송 금지 기본), v0.54 실시간 관리, v0.55 통합 검증, v0.56 비공개 개발/공개 배포 분리, v0.57 권한·보안 강화. 공개 설정 변경은 하지 않음.

## v0.53–v0.57 통합 시험판 — 2026-12-03
- v0.53 과학 도서관 학습 도우미: 기존 교과서·노트·단원 메타데이터 및 실험 검색, 선택 PDF 본문 검색(최대 300쪽, 50쪽 결과), 지정 페이지 열기, 일반 탐구 질문 예시. 생성형 AI/API 및 OCR 미구현. PDF.js CDN 실제 로딩 미검증.
- v0.54 별도 Python 표준 라이브러리 서버 시험 패키지: 기존 /api/join,state,teacher,submit,media,leave 대응. 한 교실, 최대 30명(교사 포함), 학생 별명·복원 암호, 교사 인증키, 세션 토큰, 좌석 충돌, 과제/칠판/자료 공유, 기록·평가, 재접속 복원. 실제 HTTP loopback 검사 통과. 원격 서버/HTTPS/실기기/30명 부하 미검증. GitHub Pages에서는 서버 기능이 제공되지 않음. 서버 원본·인증키·실제 학생 데이터는 공개 저장소 미업로드.
- v0.55 통합 검사: Node 문법·ZIP 무결성·기존 자산 동일, 분리 Chromium 모의 자료 검색/페이지 이동/390px 폭, 실제 Node WebCrypto, Python 서버 권한·저장·HTTP 검사 통과. 전체 HTML Chromium 실행에서 WebGL unavailable(환경 제약) 확인, 실제 3D/PDF/Windows/브라우저 저장 지속성/모바일 실기기/독립 검증 미완료. 정식 검증 완료로 간주하지 않음.
- v0.56 공개 웹 ZIP, 비공개 서버·개발 키트, Windows Release 키트 분리. 허용 목록 기반 publish.py dry-run/apply 시험에서 기존 로비 및 업데이트 설정 보존 확인. 비공개 저장소 직접 생성 기능 없음. 기존 저장소의 공개 설정 유지; 신규 private dev 저장소 생성 및 실제 서버 배포는 별도 진행.
- v0.57 로컬 보고서 AES-256-GCM/PBKDF2-SHA256(600000회) 암호화 백업·복원, 기존 평가 보존. 실제 WebCrypto 정상 복호화, 틀린 암호/변조 거절 통과. 서버 교사/학생 권한 분리, 학생 개인 보고서 격리, 복원 암호 scrypt 해시, 토큰 만료, 출처 검사, 교실 코드별 데이터 분리. 원본 브라우저 localStorage 및 서버 데이터 파일 자체는 평문. 학교 인증/접근 제어/운영 보안 검토 전 실제 성적 저장 금지 권고.
- GitHub 교실 commit 715d6126e0033c9251a9582338ffeed5fd64bffc, blob 83362b36a0789f3bc730ad10207720e398ef5043, 신규 모듈 FNV 1618783165 로컬/원격 일치. app-version v0.57 commit a53b247698664b24e7a001a51fb8574c80fa4880. 원격 기존 원본 차이 보존. Pages 실제 공개 실행 미확인. Windows 업데이트 manifest v0.46 유지, v0.57 Release 자산 미등록.
- 로컬 파일: science_lounge_v57_integrated.html, future_science_school_v57_web_upload.zip(28178637 bytes, SHA256 bacb711e696dd34c11717fd18fa0a482e47e6d9cb8d56655fbd1437ca4bf72c7), WiseWhisper_v57_private_server_dev_kit.zip, WiseWhisper_v57_GitHub_release_kit.zip, v57_learning_test.png, WORK_STATUS_v57_integrated.md. Release asset science-school-v0.57.zip 28178541 bytes, SHA256 53075c5e0e3b6261a0ee4f07cc776de46ab7f6bb7d920c045b73d82d0d8b1517. .nojekyll 제외(기존 실행기 허용 목록 호환).
- 남은 완료 조건: 공개 웹 실제 접속/3D 조작/교과서 원본 렌더링/모바일·전자칠판 검사, Windows 업데이트 실검증 및 릴리스 등록, 비공개 개발 저장소 생성 및 소스 이전, 학교 승인 HTTPS 서버와 접근 제어·부하 검증, 실제 AI 서버 연동(승인된 외부 전송 및 API 비용). 현재 공개 주소는 유지.

## v0.58–v0.59 안정화 및 배포 시험판 — 2026-12-03
- v0.58 WebGL 초기화 실패 시 2D 대체 학습 화면(실험실·독립 전자칠판·교과서·노트·학생 탐구·학교 안내), 재시도, 키보드 접근 및 기존 조작 차단. WebGL context lost 대응 코드 및 열린 dialog 정리. 1366×768/390×844 강제 WebGL 미지원 Chromium 검사 통과(HTML set_content, 외부 캐릭터 스크립트 제외, 링크 확인; 실제 공개 주소 이동 미검증). 정상 3D 및 실제 context-loss 실기기 미검증. 로컬 정적 실행기 17845에서는 실시간 서버 별도 안내.
- 별도 Python 시험 서버: 이미 평가한 보고서 재제출 시 409 거절 및 기존 점수 보존, HTTP 대기열 64. 로컬 HTTP 30세션(교사 1·학생 29), 상태 요청 150회, 정원 초과 거절, 학생 데이터 분리, 평가 후 재제출 차단 통과. 실제 30대 기기/학교 네트워크·HTTPS·운영 보안 미검증.
- v0.59 웹 ZIP 및 별도 Windows 수동 갱신 설치 ZIP, 공개 릴리스 검증 도구·비활성 manifest 초안, 비공개 개발/서버 키트 제작. 기존 로컬 실행 주소/프로필 및 프로그램 백업 구조 유지. 신규/기존 설치용 포함 seed의 버전·SHA256·허용 경로 검사, 높은 버전 다운그레이드 방지 코드. PowerShell/Windows 실제 설치·복구 미검증. publish.py dry-run/apply 시험으로 기존 로비·업데이트 목록 보존 확인. 실제 private repo 개설/이전 및 Release 등록 기능 미지원.
- GitHub 교실 commit 912e420b5609e1e6ef703caaebe932907bb55936, blob 527ddcc54dc9c2aefa3153a54374c8f3f9963de1, fallback markup FNV 2984878747, JS FNV 3602441800 로컬/원격 일치. app-version v0.59 commit 71d32dab65a9470a5ac311fbe9f10b071cdab1e5. 이전 원본 차이 보존; 전체 파일 동일성 미주장. JS 문법, ZIP 무결성 및 교실/버전 이외 기존 자산 동일성 통과. 실제 Pages 공개 주소 접근 실패, 공개 릴리스 목록에는 릴리스가 표시되지 않음. 기존 updates/latest.json v0.46 유지(실제 자산 재검증 미완료).
- 산출물 science_lounge_v59_integrated.html, future_science_school_v59_web_upload.zip(28180751 bytes, SHA256 4fe9b9e46ea36760563ea69c7291a0eae8ba7ed2087638c9a53e3338213fd16a), WiseWhisper_Windows_v59_Installer.zip, WiseWhisper_v59_private_server_dev_kit.zip, WiseWhisper_v59_GitHub_release_kit.zip, v59_fallback_1366.png, v59_fallback_390.png. Release asset science-school-v0.59.zip(28180655 bytes, SHA256 e74f526dbd77b30866787aaec9ce815cd735f0f80d6de2d6575c643c1df20073).
- v1.00 정식 출시 보류: 실제 3D/교실/칠판/교과서/모바일/저장 지속성, 공개 Pages, Windows 설치·복구·릴리스 실제 다운로드, 비공개 저장소 이전, 학교 승인 서버·접근 제어 및 AI 연동 검증 필요. 독립 에이전트 검증 미실시. 기존 공개 저장소의 공개 상태와 실험실 로비 연결 유지.
