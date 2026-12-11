// =====================================================
// projects.js  (8단계 + 9단계: 언어별 필터)
// GitHub API에서 내 저장소를 가져와 카드로 보여 준다
//
//  이벤트(페이지 열림 / 재시도 클릭 / 필터 버튼 클릭)
//    → 상태 변경 (status, selectedLanguage)
//    → 화면 업데이트 (renderProjects)
// =====================================================

// ---------- 1) 설정 ----------
const GITHUB_USERNAME = 'sang-i-kim';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

const ALL_LANGUAGES = '전체';  // "전체 보기" 버튼의 이름
const NO_LANGUAGE = '기타';    // 언어 정보가 없는 저장소를 묶을 이름

// ---------- 2) 요소 선택하기 ----------
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const projectsFilterBar = document.querySelector('#filter-bar');

// ---------- 3) 상태 (지금 어떤 상황인지 기억하는 곳) ----------
const projectsState = {
  status: 'loading',                // 'loading' | 'success' | 'empty' | 'error'
  repos: [],                        // 가져온 저장소 목록
  errorHint: '',                    // 에러일 때 보여 줄 안내 문구
  selectedLanguage: ALL_LANGUAGES,  // 지금 선택된 필터 (9단계)
};

// ---------- 4) 도우미 함수 ----------
// GitHub에서 온 글자를 HTML에 넣기 전에 안전하게 바꿔 준다
const escapeHtml = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// 저장소의 언어를 알려 준다 (없으면 '기타')
const getLanguage = ({ language }) => language ?? NO_LANGUAGE;

// 지금 선택된 필터에 맞는 저장소만 골라낸다 (filter!)
const getVisibleRepos = () => {
  const { repos, selectedLanguage } = projectsState;

  if (selectedLanguage === ALL_LANGUAGES) {
    return repos;
  }
  return repos.filter((repo) => getLanguage(repo) === selectedLanguage);
};

// 저장소 하나 → 카드 HTML 하나
const createCardHtml = (repo) => {
  const { name, description, html_url, stargazers_count } = repo; // 구조분해 할당

  return `
    <article class="card reveal">
      <h3 class="card-title">${escapeHtml(name)}</h3>
      <p class="card-desc">${escapeHtml(description ?? '설명이 없습니다.')}</p>
      <p class="card-meta">${escapeHtml(getLanguage(repo))} · ⭐ ${stargazers_count}</p>
      <a class="card-link" href="${escapeHtml(html_url)}" target="_blank" rel="noopener noreferrer">GitHub에서 보기</a>
    </article>
  `;
};

// ---------- 5) 화면 업데이트 (렌더링) ----------
// 필터 버튼 줄 그리기: [전체] [JavaScript] [HTML] ...
const renderFilterBar = () => {
  const { status, repos, selectedLanguage } = projectsState;

  // 성공 상태가 아니면 필터 버튼은 필요 없다
  if (status !== 'success') {
    projectsFilterBar.innerHTML = '';
    return;
  }

  // 저장소들의 언어를 모아서 중복을 없애고, 맨 앞에 '전체'를 붙인다
  const languages = [ALL_LANGUAGES, ...new Set(repos.map(getLanguage))];

  projectsFilterBar.innerHTML = languages
    .map((language) => {
      const isActive = language === selectedLanguage;
      return `
        <button type="button" class="filter-btn${isActive ? ' active' : ''}"
                data-language="${escapeHtml(language)}" aria-pressed="${isActive}">
          ${escapeHtml(language)}
        </button>
      `;
    })
    .join('');
};

// 상태(projectsState)를 보고, 딱 알맞은 화면 하나만 보여 준다
const renderProjects = () => {
  const { status, errorHint } = projectsState;

  // 먼저 모두 비운다 (이전 상태의 화면이 남아 있지 않게)
  projectsStatus.innerHTML = '';
  projectsGrid.innerHTML = '';
  renderFilterBar();

  if (status === 'loading') {
    projectsStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p class="status-message">로딩 중...</p>
    `;
    return;
  }

  if (status === 'error') {
    projectsStatus.innerHTML = `
      <p class="status-message">프로젝트를 불러올 수 없습니다.</p>
      <p class="status-hint">${errorHint}</p>
      <button type="button" class="btn btn-primary" id="retry-button">다시 시도</button>
    `;
    // 버튼은 방금 만들어졌으니, 만든 직후에 이벤트를 연결한다
    document.querySelector('#retry-button').addEventListener('click', loadProjects);
    return;
  }

  // 성공 상태: 필터에 맞는 저장소만 카드로 만든다
  const visibleRepos = getVisibleRepos();

  if (status === 'empty' || visibleRepos.length === 0) {
    projectsStatus.innerHTML = `
      <p class="status-message">표시할 프로젝트가 없습니다.</p>
    `;
    return;
  }

  projectsGrid.innerHTML = visibleRepos.map(createCardHtml).join('');
  observeReveal(projectsGrid.querySelectorAll('.card')); // 카드도 스르륵 나타나게
};

// ---------- 6) 상태 바꾸기 ----------
// 새 값을 상태에 덮어쓰고 → 화면을 다시 그린다
const setProjectsState = (newState) => {
  Object.assign(projectsState, newState);
  renderProjects();
  // "프로젝트 상태가 바뀌었어요!" 하고 다른 파일(skills.js)에게 알려 준다
  document.dispatchEvent(new CustomEvent('projects:changed'));
};

// 에러 종류에 따라 안내 문구를 고른다
const getErrorHint = (error) => {
  if (error.message === '403') {
    return 'GitHub 요청 횟수 제한(시간당 60회)에 걸렸어요. 잠시 뒤에 다시 시도해 주세요.';
  }
  if (error.message === '404') {
    return 'GitHub 사용자를 찾을 수 없어요. 아이디가 맞는지 확인해 주세요.';
  }
  return '인터넷 연결을 확인하고 다시 시도해 주세요.';
};

// ---------- 7) 데이터 가져오기 (비동기) ----------
const loadProjects = async () => {
  setProjectsState({
    status: 'loading',
    repos: [],
    errorHint: '',
    selectedLanguage: ALL_LANGUAGES, // 다시 불러오면 필터도 '전체'로 되돌린다
  });

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(String(response.status));
    }

    const repos = await response.json();
    const myRepos = repos.filter((repo) => !repo.fork); // 포크(복사해 온 저장소)는 뺀다

    setProjectsState({
      status: myRepos.length > 0 ? 'success' : 'empty',
      repos: myRepos,
    });
  } catch (error) {
    setProjectsState({ status: 'error', errorHint: getErrorHint(error) });
  }
};

// ---------- 8) 이벤트 연결 ----------
// 필터 버튼은 화면을 다시 그릴 때마다 새로 만들어진다.
// 그래서 버튼에 하나씩 연결하지 않고, "부모(필터 줄)"가 대신 클릭을 받는다.
projectsFilterBar.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return; // 버튼이 아닌 곳을 눌렀으면 무시

  setProjectsState({ selectedLanguage: button.dataset.language });

  // 화면이 다시 그려져도 키보드 커서가 그 버튼에 남아 있게 한다
  projectsFilterBar.querySelector('.filter-btn.active')?.focus();
});

// ---------- 9) 시작! ----------
loadProjects();