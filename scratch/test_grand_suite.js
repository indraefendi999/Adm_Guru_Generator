/**
 * test_grand_suite.js - Automated Test Suite for GuruSuite AI v3.0.0 Grand Suite
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const appJsPath = path.join(__dirname, '..', 'app.js');
const indexHtmlPath = path.join(__dirname, '..', 'index.html');

console.log('🧪 Starting GuruSuite AI v3.0.0 Grand Suite Test Suite...\n');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

// 1. Read app.js and index.html
const appJsCode = fs.readFileSync(appJsPath, 'utf8');
const indexHtmlCode = fs.readFileSync(indexHtmlPath, 'utf8');

assert(appJsCode.length > 50000, `app.js loaded successfully (${appJsCode.length} bytes)`);
assert(indexHtmlCode.length > 50000, `index.html loaded successfully (${indexHtmlCode.length} bytes)`);

// 2. Verify all 10 module elements exist in index.html
console.log('\n🔍 Checking DOM IDs in index.html:');
const requiredIds = [
  // 1. Absensi
  'pane-absensi', 'absensi-tab-daily-btn', 'absensi-tab-monthly-btn', 'absensi-subpane-daily',
  'absensi-subpane-monthly', 'absensi-date-picker', 'attendance-table-tbody', 'monthly-attendance-tbody',
  'att-stat-h', 'att-stat-s', 'att-stat-i', 'att-stat-a', 'att-stat-pct',
  // 2. Jurnal
  'pane-jurnal', 'journal-input-date', 'journal-input-hours', 'journal-input-status',
  'journal-input-class', 'journal-input-mapel', 'journal-input-material', 'journal-input-reflection',
  'journal-table-tbody', 'journal-total-badge',
  // 3. Modul Ajar
  'pane-modul', 'modul-subject', 'modul-fase', 'modul-time', 'modul-model', 'modul-topic',
  'rendered-modul-content', 'modul-ai-badge', 'btn-generate-modul', 'modul-dimensi', 'modul-karakteristik',
  // 4. Bank Soal
  'pane-soal', 'rendered-naskah-container', 'rendered-kisi-tbody', 'rendered-kartu-container', 'rendered-kunci-container',
  // 5. LMS & CBT
  'pane-lms', 'lms-view-guru', 'lms-view-siswa', 'lms-role-guru-btn', 'lms-role-siswa-btn',
  'lms-grades-tbody', 'lms-analysis-tbody', 'cbt-student-select', 'cbt-violation-badge', 'cbt-question-container',
  // 6. Buku Nilai & Rapor
  'pane-rapor', 'weight-formatif', 'weight-sumatif-bab', 'weight-sas', 'leger-table-tbody',
  'rapor-student-picker', 'printable-report-sheet', 'official-school-stamp',
  // 7. Projek P5
  'pane-p5', 'p5-project-picker', 'p5-tab-modul-btn', 'p5-tab-matriks-btn', 'p5-tab-rapor-btn',
  // 8. Tabungan Siswa
  'pane-tabungan', 'savings-total-display', 'savings-student-tbody', 'savings-table-tbody',
  'modal-saving-passbook', 'passbook-student-name', 'passbook-account-no', 'passbook-balance-display',
  'passbook-tx-tbody', 'modal-tx-type', 'modal-tx-amount', 'modal-tx-desc',
  // 9. Kas Kelas
  'pane-kas', 'kas-balance-display', 'kas-total-in', 'kas-total-out', 'cash-dues-total',
  'weekly-cash-matrix-tbody', 'cash-table-tbody',
  // 10. Pengaturan & Kop
  'modal-settings', 'set-teacher-name', 'set-ai-model', 'set-show-stamp',
  // 11. Multi-Jenjang Adaptation Elements
  'cfg-class-stage', 'set-school-stage', 'gen-option-count', 'gen-subject-chips', 'modul-subject-chips', 'p5-stage-recommendation-badge',
  // 12. Authentication & Login Gate Elements
  'view-login-gate', 'login-school-banner', 'login-tab-guru-btn', 'login-tab-siswa-btn',
  'form-login-guru', 'form-login-siswa', 'login-input-nip', 'login-input-pass', 'login-remember-me',
  'login-btn-submit-guru', 'login-select-student', 'login-input-student-pin',
  'login-btn-submit-siswa', 'topbar-logout-btn', 'sidebar-logout-btn',
  'card-first-run-setup', 'setup-school-name', 'setup-school-stage', 'setup-teacher-name', 'setup-teacher-nip', 'setup-teacher-pass', 'setup-btn-submit', 'card-regular-login',
  // 13. Student Role Sandboxing & Kiosk Elements
  'sidebar-teacher-menu', 'sidebar-student-menu', 'sidebar-student-name', 'sidebar-student-sub',
  'menu-btn-student-cbt', 'lms-role-switcher-container',
  // 14. 4 Pillars Kisi-Kisi & Kartu Soal Elements
  'kisi-cognitive-distribution-card', 'kisi-bar-l1', 'kisi-bar-l2', 'kisi-bar-l3',
  'kisi-stat-l1', 'kisi-stat-l2', 'kisi-stat-l3', 'kisi-indicator-mode-badge', 'toggle-distractor-analysis',
  // 15. AI Diagnostics & Master Key Elements (v4.1.0)
  'gen-ai-status-card', 'gen-ai-status-dot', 'gen-ai-status-title', 'gen-ai-status-desc', 'btn-test-ai', 'btn-generate-ai',
  // 16. AKM & HOTS Assessment Suite Elements (v4.5.0)
  'gen-count-pg', 'gen-count-pgk', 'gen-count-isian', 'gen-count-uraian', 'gen-cognitive-dist', 'gen-total-count-pill',
  // 17. Question Image Modal Elements (v4.6.0)
  'modal-question-image', 'qimg-dropzone', 'qimg-file-input', 'qimg-url-input', 'qimg-caption', 'qimg-preview', 'qimg-preview-container', 'qimg-btn-remove',
  // 18. Smart Import Word/PDF, Paket A/B, Sync CBT & Anti-Tab Switch Elements (v4.7.0)
  'btn-open-import-soal', 'modal-import-soal', 'import-title', 'import-subject', 'import-grade', 'import-file-input', 'import-file-status', 'import-raw-preview',
  'studio-variant-select', 'cbt-antitab-toggle', 'cbt-max-violations', 'lms-kktp-input', 'lms-sync-target', 'btn-sync-cbt-rapor', 'lms-analysis-summary',
  'cbt-cheat-warning-overlay', 'cbt-cheat-warning-msg'
];

requiredIds.forEach(id => {
  const exists = indexHtmlCode.includes(`id="${id}"`);
  assert(exists, `Element id="${id}" exists in index.html`);
});

// 3. Verify JavaScript logic in sandbox
console.log('\n⚙️ Checking app.js Methods and Logics in Mock Environment:');

// Create mock browser environment
function createMockClassList() {
  const classes = new Set();
  return {
    add: (...cls) => cls.forEach(c => classes.add(c)),
    remove: (...cls) => cls.forEach(c => classes.delete(c)),
    toggle: (c) => classes.has(c) ? classes.delete(c) : classes.add(c),
    contains: (c) => classes.has(c)
  };
}

const domElements = {};
requiredIds.forEach(id => {
  domElements[id] = {
    value: '',
    checked: true,
    textContent: '',
    innerHTML: '',
    style: {},
    classList: createMockClassList(),
    appendChild(child) { if (child && child.innerHTML) this.innerHTML += child.innerHTML; }
  };
});

const mockLocalStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; },
  clear() { this.store = {}; }
};

const sandbox = {
  document: {
    getElementById: (id) => domElements[id] || {
      value: '',
      checked: true,
      textContent: '',
      innerHTML: '',
      style: {},
      classList: createMockClassList(),
      appendChild: () => {}
    },
    querySelector: () => ({ checked: true, value: 'H' }),
    createElement: () => ({
      className: '',
      innerHTML: '',
      appendChild: () => {},
      classList: { add: () => {}, remove: () => {} },
      remove: () => {}
    }),
    body: { appendChild: () => {} },
    addEventListener: () => {}
  },
  window: {
    scrollTo: () => {},
    print: () => {},
    open: () => ({ document: { write: () => {}, close: () => {} } }),
    location: { reload: () => {} }
  },
  localStorage: mockLocalStorage,
  sessionStorage: mockLocalStorage,
  indexedDB: {
    open: () => ({ onupgradeneeded: () => {} })
  },
  alert: () => {},
  prompt: () => 'Test',
  console: console,
  setTimeout: (fn) => fn(),
  Blob: class {},
  URL: { createObjectURL: () => 'blob:url' }
};

vm.createContext(sandbox);

try {
  // Execute app.js in sandbox
  vm.runInContext(appJsCode, sandbox);
  assert(typeof sandbox.app === 'object', 'app object initialized in window context');

  const app = sandbox.app;

  // Check required methods exist
  const methods = [
    'switchAttendanceTab', 'renderAttendanceSheet', 'saveAttendance', 'renderMonthlyAttendanceMatrix', 'sendAbsenceWarningWhatsApp', 'printMonthlyAttendanceSheet',
    'renderJournalTable', 'saveJournalEntry', 'toggleJournalSupervisi', 'exportJournalWord', 'printJournalSheet',
    'loadPresetModul', 'generateModulAjar', 'renderModulPreview', 'exportModulWord',
    'createPresetDataMTK8', 'renderNaskah', 'renderKisi', 'renderKartu', 'renderKunci',
    'switchLMSRole', 'publishQuiz', 'initStudentCBTPlayer', 'submitStudentQuiz', 'renderGradesTable', 'renderCBTItemAnalysis',
    'updateRaporWeights', 'autoCalculateAllGrades', 'renderLegerTable', 'renderMultiMapelLeger', 'printAllStudentsReportBatch',
    'switchP5Project', 'initP5Module', 'renderP5View',
    'renderSavingsTable', 'openStudentSavingBookModal', 'closeStudentSavingBookModal', 'recordSavingTransactionFromModal', 'printStudentSavingBook',
    'renderCashTable', 'renderWeeklyCashMatrix', 'toggleWeeklyCashStatus', 'printCashLPJSheet',
    'openSettingsModal', 'saveSettingsFromModal', 'updateKopDisplay',
    // Multi-Jenjang Adaptation Methods
    'handleStageChange', 'handleClassStageChange', 'handleGenGradeChange', 'renderMapelQuickChips', 'updateP5RecommendationBadge', 'generateWithAI', 'createManualPackage',
    // Authentication & Session Methods
    'checkAuthSession', 'switchLoginTab', 'handleTeacherLogin', 'handleStudentLogin', 'handleQuickDemoLogin', 'handleFirstRunSetup', 'logout', 'updateTopbarUserDisplay', 'applyRoleAccessControl',
    // 4 Pillars Kisi-Kisi & Kartu Soal Methods
    'formatABCDIndicator', 'calculateCognitiveDistribution',
    // AI Diagnostics & Cloud Master Key Methods (v4.1.0)
    'updateAIStatusDisplay', 'testAIConnection', 'syncSchoolSettingsFromCloud',
    // Modul Ajar Ergonomics & AI Suite Methods (v4.3.0 / v4.4.0)
    'setModulTime', 'setModulTopic', 'handleModulFaseChange', 'updateModulAIStatusDisplay',
    'setModulKarakteristik', 'toggleModulDimensi',
    // AKM & HOTS Assessment Suite Methods (v4.5.0)
    'updateTotalSoalCount',
    // Question Image Support Methods (v4.6.0)
    'openQuestionImageModal', 'closeQuestionImageModal', 'handleQuestionImageFileInput', 'handleQuestionImagePaste', 'applyQuestionImageUrl', 'saveQuestionImage', 'removeQuestionImage',
    // Smart Import, Paket A/B, Sync CBT & Anti-Tab Switch Methods (v4.7.0)
    'openImportSoalModal', 'closeImportSoalModal', 'handleImportSoalFile', 'parseImportedTextOffline', 'parseImportedTextWithAI',
    'applyStudioVariant', 'dismissCheatWarning', 'syncCBTGradesToRapor'
  ];

  methods.forEach(m => {
    assert(typeof app[m] === 'function', `Method app.${m} is defined`);
  });

  // Test functional execution
  console.log('\n📊 Functional Logic Tests:');
  
  // 1. Absensi
  app.renderAttendanceSheet();
  assert(true, 'app.renderAttendanceSheet() executed without throwing');
  app.renderMonthlyAttendanceMatrix();
  assert(true, 'app.renderMonthlyAttendanceMatrix() executed without throwing');

  // 2. Modul Ajar
  app.loadPresetModul(false);
  assert(sandbox.state.currentModul !== null, 'state.currentModul populated by loadPresetModul');
  assert(sandbox.state.currentModul.components.diferensiasi !== undefined, 'Diferensiasi visual/auditori/kinestetik present in currentModul');
  assert(sandbox.state.currentModul.components.rubrikObservasi !== undefined, 'Rubrik observasi sikap present in currentModul');

  // 3. Bank Soal MTK8
  const mtk = app.createPresetDataMTK8();
  assert(mtk.questions[0].cognitiveLevel === 'L1', 'Question 1 cognitiveLevel is L1');
  assert(mtk.questions[3].cognitiveLevel === 'L3', 'Question 4 cognitiveLevel is L3 HOTS');
  assert(typeof mtk.questions[3].stimulus === 'string', 'Question 4 contains contextual stimulus text');

  // 4. Rapor & Bobot
  app.updateRaporWeights(50, 25, 25);
  assert(sandbox.state.raporWeights.formatif === 50, 'raporWeights formatif updated to 50%');
  assert(sandbox.state.raporWeights.sumatifBab === 25, 'raporWeights sumatifBab updated to 25%');

  // 5. P5 Multi-Projek
  app.switchP5Project('P5-002');
  assert(sandbox.state.activeP5ProjectId === 'P5-002', 'Switched to active P5 project P5-002 (Suara Demokrasi)');

  // 6. Tabungan Digital
  app.openStudentSavingBookModal('S01');
  assert(sandbox.state.activeSavingStudentId === 'S01', 'Active student passbook is S01');

  // 7. Kas Weekly Checklist
  const initW1 = sandbox.state.cashMatrix.dues['S01']?.w1 || false;
  app.toggleWeeklyCashStatus('S01', 'w1');
  assert(sandbox.state.cashMatrix.dues['S01'].w1 === !initW1, 'Toggled weekly cash dues status for S01 week 1');

  // 8. Multi-Jenjang Adaptation Tests
  console.log('\n🎓 Multi-Jenjang (SD, SMP, SMA, SMK) Tests:');
  
  // Test Stage Switch to SD
  app.handleStageChange('SD');
  assert(sandbox.state.settings.stage === 'SD', 'Stage switched to SD');
  
  // Test Stage Switch to SMK
  app.handleStageChange('SMK');
  assert(sandbox.state.settings.stage === 'SMK', 'Stage switched to SMK');

  // Test P5 Vokasi Presets (P5-004 & P5-005)
  assert(sandbox.state.p5Projects.length >= 5, `P5 projects count is ${sandbox.state.p5Projects.length} (>= 5 projects)`);
  assert(sandbox.state.p5Projects.some(p => p.id === 'P5-004'), 'P5-004 Kebekerjaan preset present');
  assert(sandbox.state.p5Projects.some(p => p.id === 'P5-005'), 'P5-005 Budaya Kerja preset present');

  // Test Adaptive Option Counts: SD (3 options) vs SMA/SMK (5 options)
  const ipas4 = app.createPresetDataIPAS4();
  assert(ipas4.questions[0].options.length === 3, `SD Fase B IPAS4 has 3 options (A, B, C): actual ${ipas4.questions[0].options.length}`);

  const bind10 = app.createPresetDataBInd10();
  assert(bind10.questions[0].options.length === 5, `SMA Fase E BInd10 has 5 options (A, B, C, D, E): actual ${bind10.questions[0].options.length}`);

  // Test Manual & AI Package Creation with Option Count
  app.createManualPackage();
  assert(sandbox.state.currentPackage !== null, 'createManualPackage created currentPackage');
  assert(sandbox.state.currentPackage.questions.length > 0, 'currentPackage has questions');

  // 9. Login & Authentication Tests
  console.log('\n🔐 Login & Authentication Tests:');
  app.checkAuthSession();
  assert(typeof sandbox.state.auth === 'object', 'state.auth is initialized');

  // First Run Setup Test
  app.handleFirstRunSetup();
  assert(sandbox.state.teachers.length === 1, 'First run setup created 1 teacher');
  assert(sandbox.state.auth.isLoggedIn === true, 'First run setup logged in user');
  assert(sandbox.state.auth.role === 'guru', 'First run setup logged in as guru');
  
  app.handleQuickDemoLogin('guru');
  assert(sandbox.state.auth.isLoggedIn === true, 'Guru logged in via quick demo');
  assert(sandbox.state.auth.role === 'guru', 'Auth role is guru');

  app.handleQuickDemoLogin('siswa');
  assert(sandbox.state.auth.isLoggedIn === true, 'Student logged in via quick demo');
  assert(sandbox.state.auth.role === 'siswa', 'Auth role is siswa');

  // Student Role Sandboxing & Route Guard Tests
  app.applyRoleAccessControl('siswa');
  assert(domElements['sidebar-teacher-menu'].classList.contains('hidden'), 'Teacher menu is hidden for student');
  assert(!domElements['sidebar-student-menu'].classList.contains('hidden'), 'Student menu is visible for student');
  assert(domElements['lms-role-guru-btn'].classList.contains('hidden'), 'LMS role guru button hidden for student');

  app.navigate('soal');
  assert(sandbox.state.activePane === 'lms', 'Route guard kept unauthorized student navigate in lms');

  app.applyRoleAccessControl('guru');
  assert(!domElements['sidebar-teacher-menu'].classList.contains('hidden'), 'Teacher menu is visible for guru');
  assert(domElements['sidebar-student-menu'].classList.contains('hidden'), 'Student menu is hidden for guru');

  app.switchLoginTab('guru');
  assert(sandbox.state.auth.role === 'guru', 'Login tab switched to guru');

  // 10. 4 Pillars of Kisi-Kisi & Kartu Soal Tests
  console.log('\n📝 4 Pillars of Kisi-Kisi & Kartu Soal Tests:');
  const mtk8Pkg = app.createPresetDataMTK8();
  const dist = app.calculateCognitiveDistribution(mtk8Pkg);
  assert(dist.total === 4, `Cognitive total questions is 4: actual ${dist.total}`);
  assert(dist.l1.count >= 1, `L1 question count >= 1: actual ${dist.l1.count}`);
  assert(dist.l2.count >= 2, `L2 question count >= 2: actual ${dist.l2.count}`);
  assert(dist.l3.count >= 1, `L3 question count >= 1: actual ${dist.l3.count}`);
  assert(dist.l1.percent + dist.l2.percent + dist.l3.percent === 100, `Cognitive percentage sums to 100%: actual ${dist.l1.percent + dist.l2.percent + dist.l3.percent}%`);

  const abcd = app.formatABCDIndicator(mtk8Pkg.questions[0], mtk8Pkg);
  assert(abcd.toLowerCase().includes('peserta didik'), 'ABCD indicator contains Audience (peserta didik)');
  assert(abcd.toLowerCase().includes('dapat'), 'ABCD indicator contains Behavior (dapat ...)');
  assert(abcd.toLowerCase().includes('tepat') || abcd.toLowerCase().includes('benar'), 'ABCD indicator contains Degree');

  assert(typeof mtk8Pkg.questions[0].distractors === 'object', 'Question 1 has distractors rationale dictionary');
  assert(typeof mtk8Pkg.questions[0].distractors['A'] === 'string', 'Question 1 has option A distractor rationale');

  app.renderKisi(mtk8Pkg);
  assert(true, 'app.renderKisi(mtk8Pkg) executed without throwing');

  app.renderKartu(mtk8Pkg);
  assert(true, 'app.renderKartu(mtk8Pkg) executed without throwing');

  // 15. AI Diagnostics & Status Display Tests (v4.1.0)
  console.log('\n🤖 Testing AI Diagnostics & Status Display:');
  sandbox.state.settings.apiKey = '';
  app.updateAIStatusDisplay();
  const offlineTitle = domElements['gen-ai-status-title'].textContent;
  assert(offlineTitle.includes('Mode Standar Offline'), `Offline banner displayed when apiKey empty: "${offlineTitle}"`);

  sandbox.state.settings.apiKey = 'AIzaSyTestValidFakeKey123';
  sandbox.state.settings.aiModel = 'gemini-3.1-flash-lite';
  app.updateAIStatusDisplay();
  const onlineTitle = domElements['gen-ai-status-title'].textContent;
  assert(onlineTitle.includes('Mesin AI Gemini Aktif'), `Active AI banner displayed when apiKey present: "${onlineTitle}"`);

  assert(typeof app.testAIConnection === 'function', 'app.testAIConnection is callable');
  assert(typeof app.syncSchoolSettingsFromCloud === 'function', 'app.syncSchoolSettingsFromCloud is callable');

  // 16. Modul Ajar Ergonomics & AI Tests (v4.3.0)
  console.log('\n📘 Testing Modul Ajar Ergonomics & AI Suite (v4.3.0):');
  app.setModulTime('2 x 40 Menit (SMP)');
  assert(domElements['modul-time'].value === '2 x 40 Menit (SMP)', 'setModulTime sets time input');

  app.setModulTopic('Aljabar & Persamaan Linear');
  assert(domElements['modul-topic'].value === 'Aljabar & Persamaan Linear', 'setModulTopic sets topic input');

  app.handleModulFaseChange('Fase D');
  assert(domElements['modul-fase'].value === 'Fase D', 'handleModulFaseChange sets fase select');

  app.updateModulAIStatusDisplay();
  const modulAiBadge = domElements['modul-ai-badge'];
  assert(modulAiBadge !== undefined, 'modul-ai-badge updated cleanly');

  // Deep Learning Kemendikdasmen v4.4.0 assertions
  app.setModulKarakteristik('Mayoritas kinestetik & visual');
  assert(domElements['modul-karakteristik'].value === 'Mayoritas kinestetik & visual', 'setModulKarakteristik sets input');

  app.toggleModulDimensi('Kreativitas');
  assert(domElements['modul-dimensi'].value.includes('Kreativitas'), 'toggleModulDimensi appends Kreativitas');

  // 17. AKM & HOTS Assessment Suite Tests (v4.5.0)
  console.log('\n🎯 Testing AKM & HOTS Assessment Suite (v4.5.0):');
  domElements['gen-count-pg'].value = '8';
  domElements['gen-count-pgk'].value = '4';
  domElements['gen-count-isian'].value = '0';
  domElements['gen-count-uraian'].value = '3';
  const totalCountResult = app.updateTotalSoalCount();
  assert(totalCountResult === 15, `updateTotalSoalCount returns 15: actual ${totalCountResult}`);
  assert(domElements['gen-total-count-pill'].textContent === 'Total: 15 Soal', 'gen-total-count-pill updated with "Total: 15 Soal"');

  const akmTestPkg = {
    id: 'TEST-AKM-001',
    subject: 'Ilmu Pengetahuan Alam & Sosial',
    grade: 'Kelas 5 SD (Fase C)',
    questions: [
      { number: 1, type: 'pg', cognitiveLevel: 'L2', questionText: 'Soal PG 1', options: ['A. 1', 'B. 2'], correctAnswer: 'A', scoreWeight: 1, discussion: 'Pembahasan PG', distractors: { 'A': 'Benar', 'B': 'Salah' } },
      { number: 2, type: 'pgk', cognitiveLevel: 'L3', questionText: 'Pernyataan mana yang benar?', options: ['Pernyataan A', 'Pernyataan B'], correctAnswer: 'Pernyataan A', scoreWeight: 2, stimulus: 'Data riset...', discussion: 'Pembahasan PGK', distractors: { 'Pernyataan A': 'Benar' } },
      { number: 3, type: 'uraian', cognitiveLevel: 'L3', questionText: 'Jelaskan argumen Anda!', correctAnswer: 'Inti jawaban', scoreWeight: 4, discussion: 'Pembahasan Uraian', scoringRubric: [{ score: 4, criteria: 'Lengkap' }] }
    ]
  };

  app.renderNaskah(akmTestPkg);
  const naskahHtml = domElements['rendered-naskah-container'].innerHTML;
  assert(naskahHtml.includes('Pilihan Ganda Kompleks (Model AKM)'), 'renderNaskah includes PG Kompleks (Model AKM) header');
  assert(naskahHtml.includes('Pernyataan mana yang benar?'), 'renderNaskah includes PGK question text');

  app.renderKunci(akmTestPkg);
  const kunciHtml = domElements['rendered-kunci-container'].innerHTML;
  assert(kunciHtml.includes('BAGIAN A: TABEL RINGKASAN KUNCI JAWABAN & BOBOT'), 'renderKunci renders Bagian A: Tabel Ringkasan');
  assert(kunciHtml.includes('BAGIAN B: PEMBAHASAN KONSEPTUAL & ANALISIS PENGECOH'), 'renderKunci renders Bagian B: Pembahasan Konseptual & Analisis Pengecoh');
  assert(kunciHtml.includes('BAGIAN C: PEDOMAN PENSKORAN & RUBRIK ANALITIK URAIAN'), 'renderKunci renders Bagian C: Pedoman Penskoran & Rubrik Analitik Uraian');

  // 18. Question Image Support Tests (v4.6.0)
  console.log('\n🖼️ Testing Question Image Management & Rendering (v4.6.0):');
  const testImgPkg = {
    id: 'TEST-IMG-001',
    subject: 'IPA',
    grade: 'Kelas 5 SD',
    questions: [
      { number: 1, type: 'pg', questionText: 'Amati gambar berikut!', image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', imageCaption: 'Gambar 1. Daur Hidup', options: ['A. 1', 'B. 2'], correctAnswer: 'A' }
    ]
  };
  sandbox.state.currentPackage = testImgPkg;
  app.renderNaskah(testImgPkg);
  assert(domElements['rendered-naskah-container'].innerHTML.includes('Gambar 1. Daur Hidup'), 'renderNaskah renders image caption');
  app.renderKartu(testImgPkg);
  assert(domElements['rendered-kartu-container'].innerHTML.includes('Gambar 1. Daur Hidup'), 'renderKartu renders image caption');
  app.initStudentCBTPlayer();
  assert(domElements['cbt-question-container'].innerHTML.includes('Gambar 1. Daur Hidup'), 'CBT player renders question image');

  // 19. Smart Import, Paket A/B, Sync CBT & Real Item Analysis Tests (v4.7.0)
  console.log('\n📥 Testing Smart Import, Paket A/B, Sync CBT & Item Analysis (v4.7.0):');
  domElements['import-title'].value = 'Ulangan Harian Import';
  domElements['import-subject'].value = 'IPA';
  domElements['import-grade'].value = 'Kelas 8';
  domElements['import-raw-preview'].value = '1. Proses fotosintesis menghasilkan?\nA. Oksigen\nB. Karbon dioksida\nC. Nitrogen\nD. Hidrogen\nKunci: A\n2. Organel sel tempat respirasi adalah?\nA. Ribosom\nB. Mitokondria\nC. Lisosom\nD. Vakuola\nKunci: B';
  app.parseImportedTextOffline();
  assert(sandbox.state.currentPackage !== null, 'parseImportedTextOffline builds currentPackage');
  assert(sandbox.state.currentPackage.questions.length === 2, `parseImportedTextOffline parsed 2 questions: actual ${sandbox.state.currentPackage.questions.length}`);
  assert(sandbox.state.currentPackage.questions[0].correctAnswer === 'A', 'Imported Q1 correctAnswer is A');
  assert(sandbox.state.currentPackage.questions[1].correctAnswer === 'B', 'Imported Q2 correctAnswer is B');

  // Test Paket A/B variant shuffling
  app.applyStudioVariant('A');
  assert(sandbox.state.studioVariant === 'A', 'applyStudioVariant switched to Paket A');
  assert(sandbox.state.currentPackage.title.includes('[PAKET A]'), 'Paket A title badge applied');
  app.applyStudioVariant('B');
  assert(sandbox.state.studioVariant === 'B', 'applyStudioVariant switched to Paket B');
  assert(sandbox.state.currentPackage.title.includes('[PAKET B]'), 'Paket B title badge applied');
  app.applyStudioVariant('orig');
  assert(sandbox.state.studioVariant === 'orig', 'applyStudioVariant restored original package');

  // Test Sync CBT -> Buku Nilai & Real Item Analysis
  sandbox.state.lmsGrades = [
    {
      studentId: 'S01', studentName: 'Siswa 1', noAbsen: '01', quizTitle: sandbox.state.currentPackage.title,
      correctCount: 2, totalQuestions: 2, grade: 100, violations: 0,
      answers: { 1: { chosen: 'A', isCorrect: true }, 2: { chosen: 'B', isCorrect: true } }
    },
    {
      studentId: 'S02', studentName: 'Siswa 2', noAbsen: '02', quizTitle: sandbox.state.currentPackage.title,
      correctCount: 1, totalQuestions: 2, grade: 50, violations: 2,
      answers: { 1: { chosen: 'A', isCorrect: true }, 2: { chosen: 'C', isCorrect: false } }
    }
  ];
  domElements['lms-sync-target'].value = 'sumatifBab';
  app.syncCBTGradesToRapor();
  assert(sandbox.state.raporGrades.studentGrades['S01'].sumatifBab === 100, 'syncCBTGradesToRapor synced S01 grade (100) to sumatifBab');
  assert(sandbox.state.raporGrades.studentGrades['S02'].sumatifBab === 50, 'syncCBTGradesToRapor synced S02 grade (50) to sumatifBab');

  domElements['lms-kktp-input'].value = '75';
  app.renderCBTItemAnalysis();
  const analysisHtml = domElements['lms-analysis-tbody'].innerHTML;
  const summaryHtml = domElements['lms-analysis-summary'].innerHTML;
  assert(analysisHtml.includes('P: 1.00'), 'Real item analysis computed P: 1.00 for Q1');
  assert(analysisHtml.includes('P: 0.50'), 'Real item analysis computed P: 0.50 for Q2');
  assert(summaryHtml.includes('Siswa 2 (50)'), 'Item analysis summary lists remedial student Siswa 2 (50)');

  // Test Legacy .doc & .rtf extraction (v4.7.1)
  const htmlDocText = app._extractTextFromHTMLString('<html><body><p>1. Ibu kota Indonesia?</p><p>A. Jakarta</p></body></html>');
  assert(htmlDocText.includes('1. Ibu kota Indonesia?') && htmlDocText.includes('A. Jakarta'), '_extractTextFromHTMLString extracts clean text from HTML .doc');
  const rtfText = app._extractTextFromRTF('{\\rtf1\\ansi{\\fonttbl\\f0 Arial;}1. Berapakah 2+2?\\par A. 4\\par}');
  assert(rtfText.includes('1. Berapakah 2+2?') && rtfText.includes('A. 4'), '_extractTextFromRTF extracts clean text from RTF');

} catch (err) {
  assert(false, `Execution error in sandbox: ${err.message}\n${err.stack}`);
}

console.log(`\n===========================================`);
console.log(`TEST SUMMARY: ${passed} Passed, ${failed} Failed`);
console.log(`===========================================\n`);

if (failed === 0) {
  console.log('🎉 ALL 10 MODULES FULLY VALIDATED AND FUNCTIONAL! (Grand Suite v3.0.0 Ready)');
} else {
  process.exit(1);
}
