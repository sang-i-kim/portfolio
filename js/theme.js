// =====================================================
// theme.js  (6단계)
// 다크 모드: 이벤트 → 상태 변경 → 화면 업데이트
//  - 버튼을 누르면 테마가 바뀐다
//  - 선택한 테마는 localStorage에 저장된다 (새로고침해도 유지)
//  - 저장된 선택이 없으면 컴퓨터의 시스템 설정을 따른다 (보너스)
// =====================================================

// ---------- 1) 준비물 ----------
const THEME_STORAGE_KEY = 'theme';                       // localStorage에 저장할 때 쓰는 이름
const themeToggle = document.querySelector('#theme-toggle');
const htmlElement = document.documentElement;            // <html> 태그
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

// ---------- 2) 상태 (지금 테마가 무엇인지 기억하는 곳) ----------
const themeState = {
  theme: 'light', // 'light' 또는 'dark'
};

// ---------- 3) 저장소 읽기/쓰기 ----------
// 브라우저 설정에 따라 localStorage가 막혀 있을 수 있어서 try/catch로 감싼다
const getSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // 저장이 안 돼도 사이트는 계속 동작한다
  }
};

// ---------- 4) 처음에 어떤 테마로 시작할지 정하기 ----------
const getInitialTheme = () => {
  const savedTheme = getSavedTheme();

  // 1순위: 내가 직접 골라서 저장해 둔 테마
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  // 2순위: 컴퓨터(시스템)가 다크 모드인지
  return systemDarkQuery.matches ? 'dark' : 'light';
};

// ---------- 5) 화면 업데이트 (렌더링) ----------
// 상태(themeState.theme)를 보고 화면을 맞춘다
const renderTheme = () => {
  const isDark = themeState.theme === 'dark';

  htmlElement.setAttribute('data-theme', themeState.theme); // CSS 변수가 통째로 바뀜
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
};

// ---------- 6) 상태 바꾸기 ----------
const setTheme = (theme) => {
  themeState.theme = theme; // 상태 변경
  renderTheme();            // 화면 업데이트
};

// ---------- 7) 이벤트 연결 ----------
// 버튼 클릭 → 반대 테마로 바꾸고 저장
themeToggle.addEventListener('click', () => {
  const nextTheme = themeState.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  saveTheme(nextTheme);
});

// 컴퓨터의 다크 모드 설정이 바뀌면 → 내가 직접 고른 적이 없을 때만 따라간다
systemDarkQuery.addEventListener('change', (event) => {
  if (!getSavedTheme()) {
    setTheme(event.matches ? 'dark' : 'light');
  }
});

// ---------- 8) 시작! ----------
setTheme(getInitialTheme());