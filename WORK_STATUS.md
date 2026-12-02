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
