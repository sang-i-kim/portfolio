// =====================================================
// contact.js  (7단계 + 9단계: Formspree로 실제 전송)
// 문의 폼: 이벤트 → 상태 변경 → 화면 업데이트
//  - 빈 칸이면 제출할 수 없다
//  - 이메일 형식이 아니면 제출할 수 없다
//  - 에러 메시지는 입력칸 바로 아래에 나온다
//  - 모두 통과하면 Formspree로 보내고, 결과를 화면에 보여 준다
// =====================================================

// ---------- 0) 설정 ----------
// Formspree에서 만든 폼의 주소를 여기에 붙여 넣으세요
// 예: 'https://formspree.io/f/abcdwxyz'
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejekqr';

// ---------- 1) 요소 선택하기 ----------
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const submitButton = document.querySelector('#submit-button');

const contactFields = ['name', 'email', 'message'];

const contactInputs = {
  name: document.querySelector('#name'),
  email: document.querySelector('#email'),
  message: document.querySelector('#message'),
};

const contactErrorElements = {
  name: document.querySelector('#name-error'),
  email: document.querySelector('#email-error'),
  message: document.querySelector('#message-error'),
};

// ---------- 2) 상태 (폼이 지금 어떤 상태인지 기억하는 곳) ----------
const contactState = {
  errors: { name: '', email: '', message: '' }, // 빈 글자('')면 "문제 없음"
  status: 'idle',                               // 'idle' | 'sending' | 'success' | 'error'
};

// 상태별로 폼 아래에 보여 줄 문구
const STATUS_MESSAGES = {
  sending: '메시지를 보내는 중입니다...',
  success: '메시지가 성공적으로 전송되었습니다. 감사합니다!',
  error: '전송에 실패했습니다. 잠시 뒤에 다시 시도해 주세요.',
};

// ---------- 3) 검사 규칙 ----------
// 이메일 모양: "글자@글자.글자" (공백은 안 됨)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 각 함수는 "에러 문구"를 돌려준다. 문제가 없으면 빈 글자('')를 돌려준다.
const validators = {
  name: (value) => {
    if (value === '') return '이름을 입력해 주세요.';
    if (value.length < 2) return '이름은 2글자 이상 입력해 주세요.';
    return '';
  },
  email: (value) => {
    if (value === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '올바른 이메일 형식이 아닙니다. (예: hello@example.com)';
    return '';
  },
  message: (value) => {
    if (value === '') return '메시지를 입력해 주세요.';
    if (value.length < 10) return '메시지는 10글자 이상 입력해 주세요.';
    return '';
  },
};

// ---------- 4) 화면 업데이트 (렌더링) ----------
// 입력칸 하나를 상태에 맞게 그린다
const renderField = (field) => {
  const message = contactState.errors[field];
  const hasError = message !== '';

  contactErrorElements[field].textContent = message;            // 에러 문구 표시/숨김
  contactInputs[field].classList.toggle('invalid', hasError);   // 빨간 테두리
  contactInputs[field].setAttribute('aria-invalid', hasError);
};

// 폼 아래 메시지와 보내기 버튼을 상태에 맞게 그린다
const renderStatus = () => {
  const { status } = contactState;
  const isSending = status === 'sending';

  formStatus.classList.remove('success', 'error');
  formStatus.textContent = STATUS_MESSAGES[status] ?? ''; // idle이면 빈 글자

  if (status === 'success' || status === 'error') {
    formStatus.classList.add(status); // 초록색 / 빨간색
  }

  submitButton.disabled = isSending;                     // 보내는 중에는 버튼 잠금
  submitButton.textContent = isSending ? '전송 중...' : '보내기';
};

// ---------- 5) 상태 바꾸기 ----------
// 입력칸 하나를 검사해서 → 상태(errors)를 바꾸고 → 화면을 다시 그린다
const updateFieldError = (field) => {
  const value = contactInputs[field].value.trim(); // 앞뒤 공백은 없애고 검사
  contactState.errors[field] = validators[field](value);
  renderField(field);
};

const setStatus = (status) => {
  contactState.status = status;
  renderStatus();
};

// ---------- 6) 이벤트 연결 ----------
contactFields.forEach((field) => {
  const input = contactInputs[field];

  // 글자를 입력할 때 (input 이벤트)
  input.addEventListener('input', () => {
    // 이전 결과(성공/실패) 메시지가 떠 있었다면 새로 쓰기 시작하는 순간 지운다
    if (contactState.status === 'success' || contactState.status === 'error') {
      setStatus('idle');
    }
    // 이미 에러가 떠 있는 칸은, 고치는 즉시 다시 검사해서 에러를 없앤다
    if (contactState.errors[field] !== '') {
      updateFieldError(field);
    }
  });

  // 칸에서 빠져나올 때 (blur 이벤트) 한 번 검사한다
  input.addEventListener('blur', () => {
    updateFieldError(field);
  });
});

// 보내기 버튼을 눌렀을 때 (submit 이벤트)
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // 브라우저가 페이지를 새로고침하는 기본 동작을 막는다

  if (contactState.status === 'sending') return; // 보내는 중에 또 누르면 무시

  // 세 칸을 모두 검사한다
  contactFields.forEach(updateFieldError);

  // 에러가 하나라도 있는지 확인한다
  const invalidField = contactFields.find((field) => contactState.errors[field] !== '');

  if (invalidField) {
    setStatus('idle');
    contactInputs[invalidField].focus(); // 처음 틀린 칸으로 커서를 옮겨 준다
    return;                              // 여기서 끝! 전송하지 않는다
  }

  // 모두 통과: Formspree로 보낸다
  setStatus('sending');

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: new FormData(contactForm),             // 폼에 적은 이름/이메일/메시지를 묶어서 보냄
      headers: { Accept: 'application/json' },     // "답을 JSON으로 주세요"
    });

    if (!response.ok) {
      throw new Error(String(response.status));    // 실패 응답이면 catch로
    }

    setStatus('success');
    contactForm.reset();                            // 폼 비우기
  } catch (error) {
    setStatus('error');
  }
});