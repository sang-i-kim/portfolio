// =====================================================
// typing.js  (9단계 보너스)
// Hero의 문구가 타자기처럼 한 글자씩 나타났다가 지워지는 효과
//
//  타이머(setTimeout) → 상태 변경(몇 글자까지 썼나) → 화면 업데이트(textContent)
// =====================================================

// ---------- 1) 설정 (내 문구로 바꿔도 좋아요) ----------
const TYPING_PHRASES = [
  '프론트엔드 개발자를 꿈꾸는 학습자', // 첫 문구는 index.html에 적어 둔 것과 같게 두세요
  '직접 만들며 배우는 사람',
  '이벤트와 상태를 공부하는 중',
];

const TYPING_SPEED = 90;          // 한 글자 쓰는 속도 (1000 = 1초)
const DELETING_SPEED = 45;        // 한 글자 지우는 속도
const PAUSE_AFTER_TYPING = 1600;  // 문구를 다 쓰고 잠깐 쉬는 시간
const PAUSE_BEFORE_NEXT = 400;    // 다 지우고 다음 문구를 쓰기 전 쉬는 시간

// ---------- 2) 요소 선택하기 ----------
const typingTarget = document.querySelector('#typing-text');

// ---------- 3) 상태 ----------
const typingState = {
  phraseIndex: 0,     // 지금 몇 번째 문구인지
  charIndex: 0,       // 지금 몇 글자까지 보여 주는지
  isDeleting: false,  // 지우는 중인지
};

// ---------- 4) 화면 업데이트 ----------
// 현재 문구를 charIndex 글자까지만 잘라서 보여 준다
const renderTyping = () => {
  const currentPhrase = TYPING_PHRASES[typingState.phraseIndex];
  typingTarget.textContent = currentPhrase.slice(0, typingState.charIndex);
};

// ---------- 5) 한 걸음씩 진행 ----------
const typingStep = () => {
  const { phraseIndex, isDeleting } = typingState;
  const currentPhrase = TYPING_PHRASES[phraseIndex];
  let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

  if (!isDeleting) {
    // 쓰는 중: 한 글자 늘린다
    typingState.charIndex += 1;

    if (typingState.charIndex === currentPhrase.length) {
      typingState.isDeleting = true; // 다 썼으면 이제 지울 차례
      delay = PAUSE_AFTER_TYPING;    // 읽을 수 있게 잠깐 쉰다
    }
  } else {
    // 지우는 중: 한 글자 줄인다
    typingState.charIndex -= 1;

    if (typingState.charIndex === 0) {
      typingState.isDeleting = false;
      typingState.phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length; // 다음 문구로 (마지막이면 처음으로)
      delay = PAUSE_BEFORE_NEXT;
    }
  }

  renderTyping();
  setTimeout(typingStep, delay); // 잠시 뒤에 다시 한 걸음
};

// ---------- 6) 시작! ----------
// 컴퓨터에서 "움직임 줄이기"를 켠 사람에게는 효과 없이 글자만 보여 준다
const typingPrefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!typingPrefersReducedMotion) {
  typingState.charIndex = 0;
  renderTyping();                // 먼저 빈 글자로 시작
  setTimeout(typingStep, 600);   // 0.6초 뒤부터 쓰기 시작
}