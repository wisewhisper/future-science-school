'use strict';

const EXAMPLE_ID = 'example-standing-wave-v1';
const LAB_ID = 'ww:04_파동과_소리_정상파공명통합.html';
const LAB_TITLE = '정상파와 공명 통합 실험실';
const LAB_URL = 'https://wisewhisper.github.io/04_파동과_소리_정상파공명통합.html?v=20261127-nosave-v2&nav=20261127-1';
const SUBJECT = '물리학';
const UNIT = '파동의 중첩과 정상파';
const NOTE_TITLE = '[예시] 정상파에서 마디와 배 찾기';
const NOTE_DB = 'ww-visual-notes-v1';
const NOTE_STORES = [['notes', {keyPath: 'id'}]];
const NOTE_FILES = ['standing-wave-note.png', 'standing-wave-note-2.png',
  'standing-wave-note-3.png', 'standing-wave-note-4.png'];
const LEGACY_NOTE_BYTES = 74797;
const LEGACY_NOTE_HASH = 'd7dfa3f92d4bb1b6bb2bdbb8ba7f43764b60133c2fa088e66dd95edf53796ec3';
const STAGES = ['도입', '예측', '실험', '분석·토론', '정리·평가'];
const CRITERIA = ['예측과 근거', '실험 과정·관찰 기록', '결과 해석·과학적 추론', '결론과 적용'];
const KEYS = {
  library: 'ww-future-school-lesson-library-v1',
  legacy: 'ww-lesson38',
  units: 'ww-unit-resource-links-v1',
  assignments: 'ww-student-assignments-v2',
  reports: 'ww-report-review-v1'
};
const sampleUnit = {
  id: EXAMPLE_ID, subject: SUBJECT, unit: UNIT, book: EXAMPLE_ID, bp: 1,
  note: EXAMPLE_ID, np: 1, labs: [LAB_ID]
};
const samplePlan = {
  title: '[예시] 정상파에서 마디는 왜 움직이지 않을까?',
  goal: '마디와 배를 찾고, 양끝 고정 줄의 모드가 변할 때 파장과 진동수가 어떻게 달라지는지 설명한다.',
  minutes: [5, 7, 15, 12, 6],
  steps: [
    '기타 줄의 진동 장면을 떠올리고, 줄의 모든 점이 같은 크기로 움직이는지 질문한다. 예시 해설 PDF 1쪽을 연다.',
    '양끝이 고정된 줄에 1·2·3차 정상파가 생길 때 줄 내부의 마디 수를 예측하고, 마디가 놓일 위치를 스케치한다.',
    '정상파와 공명 통합 실험실의 ③ 마디·배·배음 비교에서 양끝 고정 줄의 1·2·3차 모드를 비교한다. 움직이지 않는 점과 크게 진동하는 구간을 찾아 기록한다.',
    '길이 1.20 m와 파동 속력 48 m/s를 고정한 계산 예시에서 n=1·2·3의 파장과 진동수를 구해 비주얼수업노트와 비교한다.',
    '3차 모드의 내부 마디와 배의 위치를 표시하고, 마디에서 변위가 항상 0인 이유를 파동의 중첩으로 설명한다.'
  ],
  question: 'L=1.20 m인 고정 줄의 3차 모드에서 내부 마디가 어디에 있는가? 이웃한 마디 사이의 거리를 근거로 설명하라.',
  notes: '[예시 교사 메모] 양끝도 마디에 포함한다. 내부 마디 수를 물었을 때만 양끝을 제외한다.',
  assessment: '[예시 평가] 예측 근거, 관찰 기록, 결과 해석, 결론 적용을 각 5점으로 평가한다. 인접 마디 간격은 λ/2이다.',
  stage: 0, lab: 0, cursor: 0, queue: [{id: LAB_ID, seconds: 30}], unitLink49: sampleUnit
};
function labKey(id) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return h.toString(16).padStart(8, '0');
}
const assignment = {
  v: 2, c: 'EC590101', t: '정상파 탐구 · 양끝 고정 줄', g: '정상파의 마디와 배를 구분한다.',
  q: [labKey(LAB_ID)],
  task: '1·2·3차 모드의 내부 마디 수를 비교하고, 길이 1.20 m인 줄에서 3차 모드의 내부 마디 위치를 설명하세요.',
  ref: '정상파 예시 해설 1~2쪽'
};
function studentURL() {
  const bytes = new TextEncoder().encode(JSON.stringify(assignment));
  const hash = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return 'https://wisewhisper.github.io/future-science-school/student/#' + hash;
}
function sampleReport(studentNumber, prediction, observation, conclusion) {
  return {
    format: 'ww-student-report', version: 1, assignment, studentNumber,
    records: [{key: assignment.q[0], title: LAB_TITLE, prediction, observation, conclusion}],
    createdAt: '2026-12-04T00:00:00.000Z'
  };
}
const samples = [
  {
    report: sampleReport('예시-01', '3차에서는 줄 길이에 반파장 3개가 들어가 내부 마디가 두 개일 것으로 예측했다.',
      '1·2·3차의 내부 마디는 각각 0·1·2개였다. 3차의 파장은 0.80 m이고, 계산한 내부 마디 위치는 0.40 m와 0.80 m였다.',
      '이웃 마디 간격은 λ/2이다. 3차 모드의 마디를 양끝까지 포함하면 0, 0.40, 0.80, 1.20 m이다.'),
    scores: [5, 4, 5, 5],
    feedback: '내부 마디와 양끝 마디를 잘 구분했습니다. 다음에는 배의 위치도 그림에 표시해 보세요.'
  },
  {
    report: sampleReport('예시-02', '모드가 커질수록 마디가 생길 것으로 예상했다.',
      '3차 모드에서 줄 가운데에 움직이지 않는 점이 여러 개 보였다.',
      '3차 모드에서는 내부에 움직이지 않는 점이 생긴다.'),
    scores: [null, null, null, null], feedback: ''
  }
];

function read(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw === null ? fallback : JSON.parse(raw);
}
function readRows(key) {
  const rows = read(key, []);
  if (!Array.isArray(rows)) throw Error('기존 보관함 형식을 확인해 주세요.');
  return rows;
}
function savedPlan() {
  const library = read(KEYS.library, null);
  return library?.plans?.find(row => row.id === EXAMPLE_ID)?.plan || null;
}
function prepareCopy(plan, update) {
  const library = read(KEYS.library, null) || {version: 1, active: EXAMPLE_ID, plans: []};
  if (library.version !== 1 || !Array.isArray(library.plans)) throw Error('기존 수업 보관함 형식을 확인해 주세요.');
  const existing = library.plans.find(row => row.id === EXAMPLE_ID);
  if (!existing && !library.plans.length) {
    const legacy = read(KEYS.legacy, null);
    if (legacy) {
      library.active = 'legacy-' + crypto.randomUUID();
      library.plans.push({id: library.active, plan: legacy});
    }
  }
  if (!existing && library.plans.length >= 30) throw Error('수업 보관함이 30개로 가득 찼습니다.');
  if (!existing) library.plans.push({id: EXAMPLE_ID, plan});
  else if (update) existing.plan = plan;
  if (!library.plans.some(row => row.id === library.active)) library.active = EXAMPLE_ID;

  const units = readRows(KEYS.units);
  const assignments = readRows(KEYS.assignments);
  const reports = readRows(KEYS.reports);
  if (!units.some(row => row.id === EXAMPLE_ID)) units.push(sampleUnit);
  const registered = assignments.find(row => row.assignment?.c === assignment.c);
  if (registered && JSON.stringify(registered.assignment) !== JSON.stringify(assignment)) {
    throw Error('같은 코드의 다른 배정이 있어 예시를 추가할 수 없습니다.');
  }
  if (!registered) assignments.push({label: '예시 · 정상파 탐구', assignment});
  for (const sample of samples) {
    if (!reports.some(row => row.report?.assignment?.c === assignment.c &&
      row.report.studentNumber === sample.report.studentNumber)) reports.push(sample);
  }
  if (units.length > 100 || assignments.length > 100 || reports.length > 200 ||
      new TextEncoder().encode(JSON.stringify(reports)).length > 2500000) {
    throw Error('단원·배정·평가 보관함의 저장 한도를 확인해 주세요.');
  }
  return [[KEYS.library, library], [KEYS.units, units], [KEYS.assignments, assignments], [KEYS.reports, reports]];
}
function saveCopy(rows) {
  const previous = rows.map(([key]) => [key, localStorage.getItem(key)]);
  let count = 0;
  try {
    for (const [key, value] of rows) {
      localStorage.setItem(key, JSON.stringify(value));
      count++;
    }
  } catch (error) {
    for (const [key, previousValue] of previous.slice(0, count).reverse()) {
      if (previousValue === null) localStorage.removeItem(key);
      else localStorage.setItem(key, previousValue);
    }
    throw error;
  }
}

function openDB(name, stores) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.onupgradeneeded = () => {
      for (const [store, options] of stores) request.result.createObjectStore(store, options);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(Error('다른 자료 보관함 탭을 닫고 다시 시도하세요.'));
  });
}
async function addAsset(name, stores, add) {
  const db = await openDB(name, stores);
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(stores.map(([key]) => key), 'readwrite');
      let error;
      tx.oncomplete = resolve;
      tx.onabort = () => reject(error || tx.error || Error('자료 저장이 중단되었습니다.'));
      add(tx, msg => {error = Error(msg); tx.abort();});
    });
  } finally {db.close();}
}
async function getAsset(path, type) {
  const response = await fetch(path);
  if (!response.ok) throw Error('예시 자료를 열지 못했습니다.');
  const bytes = await response.arrayBuffer();
  const header = new Uint8Array(bytes, 0, Math.min(8, bytes.byteLength));
  const valid = type === 'application/pdf' ? new TextDecoder().decode(header).startsWith('%PDF-') :
    [137,80,78,71,13,10,26,10].every((byte, index) => header[index] === byte);
  if (!valid) throw Error('예시 자료 파일 형식이 다릅니다.');
  return new Blob([bytes], {type});
}
function isLegacyNoteShape(record) {
  const page = record?.pages?.[0];
  return record?.title === NOTE_TITLE && record.subject === SUBJECT && record.unit === UNIT &&
    record.pages?.length === 1 && page?.name === NOTE_FILES[0] && page?.type === 'image/png' &&
    page?.blob?.size === LEGACY_NOTE_BYTES;
}
async function readExampleNote() {
  const db = await openDB(NOTE_DB, NOTE_STORES);
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('notes', 'readonly');
      const request = tx.objectStore('notes').get(EXAMPLE_ID);
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error || Error('예시 노트를 읽지 못했습니다.'));
    });
  } finally {db.close();}
}
async function isLegacyExampleNote(record) {
  if (!isLegacyNoteShape(record) || !crypto.subtle) return false;
  const bytes = await record.pages[0].blob.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') === LEGACY_NOTE_HASH;
}
async function saveConceptNote(pages, upgrade) {
  let result = 'existing';
  await addAsset(NOTE_DB, NOTE_STORES, tx => {
    const store = tx.objectStore('notes');
    const request = store.get(EXAMPLE_ID);
    request.onsuccess = () => {
      const existing = request.result;
      if (existing && !(upgrade && isLegacyNoteShape(existing))) {
        if (existing.conceptNoteVersion !== 2) result = 'custom';
        return;
      }
      const record = {id: EXAMPLE_ID, title: NOTE_TITLE, subject: SUBJECT, unit: UNIT,
        size: pages.reduce((total, page) => total + page.blob.size, 0),
        pages, conceptNoteVersion: 2};
      if (existing) store.put(record);
      else store.add(record);
      result = existing ? 'updated' : 'added';
    };
  });
  return result;
}
async function install(plan, update = false) {
  prepareCopy(plan, update);
  const [pdf, previousNote] = await Promise.all([
    getAsset('standing-wave.pdf', 'application/pdf'), readExampleNote()
  ]);
  const upgrade = await isLegacyExampleNote(previousNote);
  let pages;
  if (!previousNote || upgrade) {
    pages = await Promise.all(NOTE_FILES.map(async name => ({
      name, type: 'image/png', blob: await getAsset(name + '?notes=2', 'image/png')
    })));
  }
  await addAsset('ww-future-school-textbooks-v1', [['books', {keyPath: 'id'}], ['pdfs']], (tx, fail) => {
    const books = tx.objectStore('books');
    const request = books.getAll();
    request.onsuccess = () => {
      const rows = request.result;
      if (rows.some(book => book.id === EXAMPLE_ID)) return;
      if (rows.length >= 50 || rows.reduce((sum, book) => sum + book.size, pdf.size) > 500 * 1048576) {
        fail('교과서 보관함의 한도(50권·500 MiB)를 확인해 주세요.');
        return;
      }
      books.add({id: EXAMPLE_ID, title: '[예시] 정상파 해설과 실험', subject: SUBJECT,
        publisher: 'WiseWhisper 자체 제작', edition: '수업 예시', filename: 'standing-wave.pdf', size: pdf.size, created: Date.now()});
      tx.objectStore('pdfs').add(pdf, EXAMPLE_ID);
    };
  });
  const noteResult = pages ? await saveConceptNote(pages, upgrade) :
    previousNote.conceptNoteVersion === 2 ? 'existing' : 'custom';
  saveCopy(prepareCopy(plan, update));
  return noteResult;
}

const element = id => document.getElementById(id);
const make = (tag, text, parent) => {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
};
const download = (obj, name) => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], {type: 'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
};
function displayPlan(plan) {
  const stages = element('steps');
  stages.replaceChildren();
  element('goal').textContent = plan.goal;
  plan.steps.forEach((step, index) => {
    const details = make('details', '', stages);
    details.open = index === 0;
    make('summary', STAGES[index] + ' · ' + plan.minutes[index] + '분', details);
    make('p', step, details);
  });
}
function loadEditor(plan) {
  element('edit-title').value = plan.title;
  element('edit-goal').value = plan.goal;
  element('edit-question').value = plan.question;
  const stages = element('edit-stages');
  stages.replaceChildren();
  for (const [i, name] of STAGES.entries()) {
    const row = make('div', '', stages);
    row.className = 'steps-edit';
    const stepLabel = make('label', name + ' 활동', row);
    const step = make('textarea', '', stepLabel);
    step.id = 'step-' + i;
    step.required = true;
    step.maxLength = 1200;
    step.value = plan.steps[i];
    const timeLabel = make('label', '분', row);
    const minutes = make('input', '', timeLabel);
    minutes.id = 'minutes-' + i;
    minutes.type = 'number';
    minutes.min = '1';
    minutes.max = '180';
    minutes.required = true;
    minutes.value = plan.minutes[i];
  }
}
function formPlan() {
  return {
    ...(savedPlan() || samplePlan),
    title: element('edit-title').value.trim(),
    goal: element('edit-goal').value.trim(),
    question: element('edit-question').value.trim(),
    steps: STAGES.map((_, i) => element('step-' + i).value.trim()),
    minutes: STAGES.map((_, i) => Number(element('minutes-' + i).value))
  };
}
async function copy(update) {
  const copyButton = element('copy-lesson'), form = element('edit-plan'), save = form.querySelector('[type="submit"]');
  const status = element('status');
  if (copyButton.disabled) return;
  copyButton.disabled = save.disabled = true;
  status.textContent = '예시 수업과 자료를 저장하는 중입니다…';
  try {
    const plan = update ? formPlan() : (savedPlan() || samplePlan);
    if (!plan.title || !plan.goal || plan.steps.some(step => !step)) throw Error('제목, 학습 목표와 단계별 활동을 모두 입력해 주세요.');
    const saveLesson = () => install(plan, update);
    const noteResult = navigator.locks ?
      await navigator.locks.request(EXAMPLE_ID, saveLesson) : await saveLesson();
    const saved = savedPlan();
    loadEditor(saved);
    displayPlan(saved);
    element('open-classroom').hidden = false;
    element('edit-details').open = true;
    copyButton.textContent = '보강 노트 4쪽 적용';
    const savedMessage = update ? '복제본에 수정 내용을 저장했습니다.' :
      '수업계획과 자료를 이 브라우저에 저장했습니다.';
    const noteMessage = noteResult === 'custom' ?
      ' 수정한 기존 노트를 보존했습니다. 새 노트는 개념 노트 링크에서 열 수 있습니다.' :
      ' 보관함의 정상파 예시 노트는 4쪽입니다.';
    status.textContent = savedMessage + noteMessage;
  } catch (error) {
    status.textContent = '저장 실패 · ' + error.message;
  } finally {
    copyButton.disabled = save.disabled = false;
  }
}
function validateReport(report) {
  const submitted = report?.assignment;
  if (report?.format !== 'ww-student-report' || report.version !== 1 ||
      !submitted || Object.entries(assignment).some(([key,value]) => JSON.stringify(submitted[key]) !== JSON.stringify(value)) ||
      !Number.isFinite(Date.parse(report.createdAt)) ||
      typeof report.studentNumber !== 'string' || !report.studentNumber.trim() || report.studentNumber.length > 12 ||
      !Array.isArray(report.records) || report.records.length !== 1 || report.records[0]?.key !== assignment.q[0] ||
      ['title','prediction','observation','conclusion'].some(key => typeof report.records[0][key] !== 'string' || report.records[0][key].length > (key === 'title' ? 500 : 2000))) {
    throw Error('이 예시 QR에서 작성한 보고서인지 확인하세요. 교사 제출용 익명 번호도 필요합니다.');
  }
  return report;
}
const matchesReport = (row, report) => row.report?.assignment?.c === report.assignment.c && row.report.studentNumber === report.studentNumber;
function showReport(row) {
  const parent = element('report'), result = element('review-status');
  try {
    row = readRows(KEYS.reports).find(old => matchesReport(old, row.report)) || row;
  } catch {}
  parent.replaceChildren();
  result.textContent = '';
  const report = row.report, record = report.records[0];
  make('h3', report.studentNumber + ' · ' + report.assignment.t, parent);
  for (const [label, key] of [['예측','prediction'], ['관찰 결과','observation'], ['결론','conclusion']]) {
    make('strong', label, parent);
    make('p', record[key] || '미작성', parent);
  }
  const scores = CRITERIA.map((name, i) => {
    const label = make('label', name, parent);
    const select = make('select', '', label);
    select.add(new Option('미평가', ''));
    for (let n = 0; n <= 5; n++) select.add(new Option(n + '점', String(n)));
    select.value = row.scores[i] ?? '';
    return select;
  });
  const feedback = make('textarea', '', make('label', '교사 피드백', parent));
  feedback.maxLength = 2000;
  feedback.value = row.feedback;
  const actions = make('div', '', parent);
  actions.className = 'actions';
  make('button', '평가 저장', actions).onclick = () => {
    try {
      const updated = scores.map(select => select.value === '' ? null : Number(select.value));
      const rows = readRows(KEYS.reports);
      const index = rows.findIndex(old => matchesReport(old, report));
      const reviewed = {report: index < 0 ? validateReport(report) : rows[index].report, scores: updated, feedback: feedback.value};
      if (index < 0) rows.push(reviewed);
      else rows[index] = reviewed;
      const value = JSON.stringify(rows);
      if (rows.length > 200 || new TextEncoder().encode(value).byteLength > 2500000) throw Error('평가 보관함의 한도를 확인해 주세요.');
      localStorage.setItem(KEYS.reports, value);
      result.textContent = updated.includes(null) ? '임시 평가를 저장했습니다.' :
        '평가를 저장했습니다. 합계 ' + updated.reduce((total, score) => total + score, 0) + '/20점';
    } catch (error) {result.textContent = '평가 저장 실패 · ' + error.message;}
  };
  make('button', '이 보고서 JSON 내려받기', actions).onclick = () =>
    download(report, '정상파_' + report.studentNumber + '_보고서.json');
}

function start() {
  let plan;
  try {plan = savedPlan()} catch {element('status').textContent = '기존 보관함을 읽을 수 없습니다. 예시는 계속 체험할 수 있습니다.';}
  if (plan) {
    element('open-classroom').hidden = false;
    element('copy-lesson').textContent = '보강 노트 4쪽 적용';
  }
  displayPlan(plan || samplePlan);
  loadEditor(plan || samplePlan);
  element('external-lab').href = LAB_URL;
  element('student').href = studentURL();
  element('task').textContent = assignment.task;
  element('copy-lesson').onclick = () => copy(false);
  element('edit-plan').onsubmit = event => {event.preventDefault(); copy(true);};
  element('save-plan').onclick = () => {
    if (element('edit-plan').reportValidity()) download({format: 'ww-lesson-library', version: 1, plans: [formPlan()]}, '정상파_수업계획.json');
  };
  element('download-assignment').onclick = () => download(assignment, '정상파_배정.json');
  const box = element('experiment-frame'), frame = element('simulation'), size = element('size-experiment');
  const toggleSize = expanded => {
    box.classList.toggle('expanded', expanded);
    size.textContent = expanded ? '원래 크기' : '실험 화면 확대';
  };
  element('open-experiment').onclick = () => {
    if (!frame.hasAttribute('src')) frame.src = LAB_URL;
    box.hidden = false;
    size.focus();
  };
  size.onclick = () => toggleSize(!box.classList.contains('expanded'));
  element('close-experiment').onclick = () => {
    frame.removeAttribute('src');
    box.hidden = true;
    toggleSize(false);
    element('open-experiment').focus();
  };
  window.addEventListener('keydown', event => {if (event.key === 'Escape' && box.classList.contains('expanded')) toggleSize(false);});
  for (const [i, row] of samples.entries()) {
    make('button', i === 0 ? '평가된 보고서 예시' : '미평가 보고서 예시', element('samples')).onclick = () => showReport(row);
  }
  element('report-file').onchange = async event => {
    try {
      const file = event.target.files[0];
      if (!file) return;
      if (file.size > 300000) throw Error('300 KB 이하의 보고서를 선택하세요.');
      const report = validateReport(JSON.parse(await file.text()));
      showReport({report, scores: [null, null, null, null], feedback: ''});
    } catch (error) {element('review-status').textContent = '보고서 열기 실패 · ' + error.message;}
    finally {event.target.value = '';}
  };
  showReport(samples[0]);
}

if (typeof document !== 'undefined') {
  const entry = element('student-entry');
  if (entry) {
    entry.href = studentURL();
    location.replace(entry.href);
  } else start();
}
