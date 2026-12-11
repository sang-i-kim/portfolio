// =====================================================
// skills.js
// Skills의 기술 버튼을 누르면
//   1) 그 기술에 대한 짧은 설명과
//   2) 그 기술로 만든 프로젝트(GitHub 저장소)를 보여 준다
//
//  이벤트(기술 버튼 클릭)
//    → 상태 변경 (어떤 기술이 선택됐는지)
//    → 화면 업데이트 (renderSkills)
//
// ※ projects.js 에서 가져온 저장소 목록(projectsState)과
//   카드 만드는 함수(createCardHtml)를 함께 사용한다.
// =====================================================

// ---------- 1) 기술 설명 (내 경험에 맞게 고쳐 쓰세요!) ----------
// language: GitHub가 저장소에 붙여 준 "주 언어" 이름
//           (null 이면 "모든 프로젝트"를 보여 준다)
const SKILL_INFO = {
  HTML: {
    description:
      '웹페이지의 뼈대를 만드는 언어예요. 이 사이트에서는 header, nav, main, section 같은 시맨틱 태그로 구조를 짰어요.',
    language: 'HTML',
  },
  CSS: {
    description:
      '웹페이지를 꾸미는 언어예요. 이 사이트에서는 CSS 변수로 다크 모드를 만들고, Flexbox와 Grid로 반응형 레이아웃을 만들었어요.',
    language: 'CSS',
  },
  JavaScript: {
    description:
      '웹페이지를 움직이게 하는 언어예요. 이 사이트에서는 이벤트, 상태, 화면 업데이트의 흐름으로 다크 모드, 폼 검증, GitHub 연동을 만들었어요.',
    language: 'JavaScript',
  },
  Python: {
    description:
      '읽기 쉬운 문법으로 다양한 프로그램을 만들 수 있는 언어예요. 변수, 조건문, 반복문, 함수 같은 기초부터 차근차근 공부하고 있어요.',
    language: 'Python',
  },
  'Git / GitHub': {
    description:
      '코드의 변경 기록을 저장하고(Git) 인터넷에 올려 관리하는(GitHub) 도구예요. 이 사이트도 GitHub에 올리고 GitHub Pages로 배포해요.',
    language: null,
  },
};

// ---------- 2) 요소 선택하기 ----------
const skillButtons = document.querySelectorAll('.skill-item');
const skillDetail = document.querySelector('#skill-detail');

// ---------- 3) 상태 ----------
const skillState = {
  selectedSkill: null, // 지금 선택된 기술 이름 (아무것도 안 눌렀으면 null)
};

// ---------- 4) 도우미 함수 ----------
// 기술 이름으로 설명을 찾는다 (목록에 없는 기술이면 기본값을 쓴다)
const getSkillInfo = (skill) =>
  SKILL_INFO[skill] ?? { description: '아직 설명이 없어요.', language: skill };

// 그 기술로 만든 저장소만 골라낸다 (filter!)
const getRelatedRepos = ({ language }) => {
  const { repos } = projectsState;

  if (language === null) {
    return repos; // 언어가 정해져 있지 않으면 전부
  }
  return repos.filter((repo) => getLanguage(repo) === language);
};

// ---------- 5) 화면 업데이트 (렌더링) ----------
const renderSkills = () => {
  const { selectedSkill } = skillState;

  // (1) 기술 버튼: 선택된 것만 보라색으로
  skillButtons.forEach((button) => {
    const isActive = button.dataset.skill === selectedSkill;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });

  // (2) 선택된 기술이 없으면 설명 영역을 비운다
  if (selectedSkill === null) {
    skillDetail.innerHTML = '';
    return;
  }

  // (3) 설명 + 프로젝트를 상황(상태)에 맞게 만든다
  const info = getSkillInfo(selectedSkill);
  const { status } = projectsState;

  let subtitle = info.language === null
    ? `${selectedSkill}로 관리하는 프로젝트`
    : `${selectedSkill}로 만든 프로젝트`;
  let bodyHtml = '';

  if (status === 'loading') {
    bodyHtml = '<p class="skill-detail-message">프로젝트를 불러오는 중이에요...</p>';
  } else if (status === 'error') {
    bodyHtml =
      '<p class="skill-detail-message">프로젝트를 불러오지 못했어요. 아래 Projects 섹션에서 다시 시도해 주세요.</p>';
  } else {
    const relatedRepos = getRelatedRepos(info);
    subtitle += ` (${relatedRepos.length}개)`;

    bodyHtml = relatedRepos.length > 0
      ? `<div class="projects-grid">${relatedRepos.map(createCardHtml).join('')}</div>`
      : '<p class="skill-detail-message">아직 이 기술로 만든 공개 프로젝트가 없어요.</p>';
  }

  skillDetail.innerHTML = `
    <div class="skill-detail-content">
      <h3 class="skill-detail-title">${escapeHtml(selectedSkill)}</h3>
      <p class="skill-detail-desc">${escapeHtml(info.description)}</p>
      <h4 class="skill-detail-subtitle">${escapeHtml(subtitle)}</h4>
      ${bodyHtml}
    </div>
  `;

  observeReveal(skillDetail.querySelectorAll('.card')); // 카드도 스르륵 나타나게
};

// ---------- 6) 이벤트 연결 ----------
// 기술 버튼을 눌렀을 때
skillButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const clickedSkill = button.dataset.skill;

    // 이미 선택된 기술을 다시 누르면 닫고, 아니면 그 기술을 선택한다
    skillState.selectedSkill =
      skillState.selectedSkill === clickedSkill ? null : clickedSkill;

    renderSkills();

    // 작은 화면에서도 설명이 보이도록 그 위치로 부드럽게 이동
    if (skillState.selectedSkill !== null) {
      skillDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
});

// 프로젝트 목록이 (불러오는 중 → 완료 등으로) 바뀌면, 열려 있는 설명도 새로 그린다
document.addEventListener('projects:changed', () => {
  if (skillState.selectedSkill !== null) {
    renderSkills();
  }
});