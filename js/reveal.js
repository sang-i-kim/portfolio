// =====================================================
// reveal.js  (5단계 → 8단계에서 조금 고침)
// 화면에 들어온 요소에 .visible 클래스를 붙여서
// 스르륵 나타나는 애니메이션을 만든다 (Intersection Observer)
//
// 8단계 변경: 나중에 JS가 만든 카드(GitHub 프로젝트)도
// 감시할 수 있도록 observeReveal() 함수로 묶었다.
// =====================================================

// 기준값 (README에도 적어 둡니다)
const REVEAL_THRESHOLD = 0.2; // 요소가 20% 이상 보이면 나타남

// 화면에 보이는지 지켜보는 "감시자" (오래된 브라우저에는 없을 수 있다)
let revealObserver = null;

if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');     // 나타나게 하기
          currentObserver.unobserve(entry.target);   // 한 번만 나타나면 되니까 감시 끝
        }
      });
    },
    { threshold: REVEAL_THRESHOLD }
  );
}

// 요소들을 감시 대상으로 등록하는 함수 (다른 JS 파일에서도 부를 수 있다)
const observeReveal = (elements) => {
  elements.forEach((element) => {
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add('visible'); // 감시자가 없으면 그냥 바로 보여 준다
    }
  });
};

// 페이지에 처음부터 있던 .reveal 요소들을 등록한다
observeReveal(document.querySelectorAll('.reveal'));