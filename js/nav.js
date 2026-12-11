// =====================================================
// nav.js  (5단계)
// - 햄버거 메뉴 열기/닫기
// - 스크롤하면 네비게이션 배경 바꾸기
// - 스크롤 탑 버튼 보이기/숨기기, 클릭하면 맨 위로
// =====================================================

// ---------- 1) 기준값 (README에도 적어 둡니다) ----------
const NAV_SCROLL_OFFSET = 60;   // 60px 이상 내려가면 네비 배경이 바뀜
const SCROLL_TOP_OFFSET = 300;  // 300px 이상 내려가면 맨 위로 버튼이 나타남

// ---------- 2) 요소 선택하기 ----------
const header = document.querySelector('.site-header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopButton = document.querySelector('#scroll-top');

// ---------- 3) 햄버거 메뉴 ----------
// 메뉴를 닫는 함수
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

// 햄버거 버튼을 누르면: 열려 있으면 닫고, 닫혀 있으면 연다 (toggle)
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');

  const isOpen = navMenu.classList.contains('active');
  hamburger.setAttribute('aria-expanded', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 메뉴 링크를 누르면 해당 섹션으로 이동하면서 메뉴는 닫는다
navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// ---------- 4) 스크롤에 따라 화면 바꾸기 ----------
const handleScroll = () => {
  const scrollY = window.scrollY; // 지금 얼마나 내려왔는지 (상태)

  // 조건이 true면 클래스를 붙이고, false면 뗀다
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_OFFSET);
  scrollTopButton.classList.toggle('show', scrollY >= SCROLL_TOP_OFFSET);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침했을 때 이미 내려와 있는 경우도 맞춰 주기

// ---------- 5) 맨 위로 버튼 ----------
scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' }); // 부드럽게 이동
});