# 미래형 과학학교 통합 — 2단계 작업 상태 (2026-12-02)
상태: 연결 모듈 및 적용 도구 제작/모의 브라우저 검증 완료. 실제 v0.38 통합·실기기·외부 사이트 확인 미완료.

## 재개 기준
- 1단계: GitHub wisewhisper/wisewhisper.github.io main, integration/lab-catalog.v1.json (109개), commit 68069de92b1bb4b4e9bb9b8a007912be296cf98c.
- 최신 교실: science_lounge_v38.html / science_campus_v38_lesson_update.zip / WORK_STATUS_v38.md. Library 목록에서는 확인하였으나 raw-byte materialization 권한 오류로 원본 확보 실패. 이전 버전으로 롤백하지 않음.
- 제공: science_school_stage02_preview.html (연결 화면 단독 실행), science_school_stage02_apply.html (원본 선택 및 새 HTML 생성), science_school_lab_bridge_stage02.js (모듈). 원본을 직접 수정하거나 GitHub에 게시하지 않음.
- 적용: apply HTML을 브라우저에서 열고 실제 science_lounge_v38.html을 선택하여 새 HTML 저장. 상대경로 자산이 필요하면 원본과 동일 폴더에 저장. 원본 보존. 생성 파일은 science_lounge_v38_stage02.html. 오른쪽 아래 온라인 과학 실험실 버튼으로 실행.

## 구현
- 109개 목록 스냅샷(실험 79, 공식 5, 전시관 9, 어플 15, 안전교육 1); 기본 실험 필터. 이름·단원·유형 검색, 실험 URL 버전 보존, GitHub JSON 수동 갱신 및 실패 시 저장 목록 유지.
- 모달 내 iframe, 목록 복귀, 교실 복귀 시 iframe 제거, 확대/축소, 새 탭 대체 경로. 기존 페이지를 재로드하지 않음. 기존 카메라/자동 시연의 일시정지 등은 별도 연동 필요.
- API: WWLabBridge.open(), openLab(id), close(), refresh(), getItems(), isOpen(); window custom events wwlab:open/launch/close. 실제 교실의 전자칠판·문·NPC에서 호출하도록 후속 연동.

## 검증
- Node JS 문법 통과, 109개 ID 고유/종류별 개수 일치.
- Chromium set_content 기반 1366×768, 390×844: 목록 79/109, 카테고리 8개 파동 목록, 맥놀이 검색 1개, 올바른 iframe URL, srcdoc 모의 화면 클릭, 확대 및 복원, 목록 및 교실 복귀, 목록 갱신 실패 대체, 재진입 통과. PC/모바일 스크린샷 확인.
- 테스트용 작은 HTML 적용 도구 다운로드 성공; 삽입부 제거 후 원본과 텍스트 일치, 가상 camera.x 및 counter 상태 유지 확인. 이 HTML은 실제 v0.38이 아님.
- 브라우저 정책으로 file:// 및 localhost 직접 탐색, 외부 실험실 접속 실패. 실제 GitHub Pages, iframe 허용, 갱신 성공, 실제 3D 카메라/기존 화면·음성/자동 시연 충돌, 모바일 실기기 미확인. 독립 에이전트 검증 미실시.

## 다음 재개
실제 v0.38 원본을 확보하거나 적용 도구로 생성한 HTML을 첨부받아 검사. 기존 과학실 문 및 전자칠판 실험 선택 기능에서 연결 모듈 호출, 기존 자동 시연 정지/재개 연동, 실제 화면의 카메라 및 터치 검증 후 2단계 완료 판정. 이후 3단계 전자칠판 내장 조작/확대 통합.
