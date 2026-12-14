# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 만든 나의 포트폴리오 웹사이트입니다.
GitHub API로 내 저장소를 불러와 Projects 섹션에 보여주고, 다크 모드·폼 검증·스크롤 인터랙션을 직접 구현했습니다.

- 🌐 **배포 URL**: https://sang-i-kim.github.io/portfolio/
- 📦 **GitHub 저장소**: https://github.com/sang-i-kim/portfolio

---

## 1. 사용 기술

| 구분 | 내용 |
|---|---|
| 마크업 | HTML5 (시맨틱 태그) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리) |
| 동작 | JavaScript ES6+ (DOM, 이벤트, fetch, async/await) |
| 외부 API | GitHub REST API |
| 폼 전송 | Formspree |
| 배포 | GitHub Pages |
| 개발 환경 | VS Code + Live Server, 최신 Chrome |

외부 라이브러리(React, jQuery, Bootstrap, Tailwind 등)는 사용하지 않았습니다.

---

## 2. 주요 기능

- 반응형 레이아웃 (모바일 → 태블릿 768px → 데스크톱 1024px)
- 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 스크롤 시 네비게이션 배경 변경
- 스크롤 애니메이션 (Intersection Observer)
- 다크 모드 (localStorage 저장, 시스템 설정 감지)
- 폼 유효성 검사 + Formspree로 실제 메일 전송
- GitHub 저장소 목록 불러오기 (로딩 / 성공 / 에러 / 빈 상태 표시)
- 언어별 프로젝트 필터
- Skills 기술 버튼: 누르면 짧은 설명과 그 기술로 만든 프로젝트를 보여줌
- Hero 타자기 효과

### 기준값 (자유롭게 바꿀 수 있는 값)

| 기능 | 기준값 | 위치 |
|---|---|---|
| 스크롤 탑 버튼이 나타나는 위치 | **300px** | `js/nav.js`의 `SCROLL_TOP_OFFSET` |
| 네비게이션 배경이 바뀌는 위치 | **60px** | `js/nav.js`의 `NAV_SCROLL_OFFSET` |
| 스크롤 애니메이션 Intersection Observer threshold | **0.2** | `js/reveal.js`의 `REVEAL_THRESHOLD` |

---

## 3. 폴더 구조와 JS 파일의 역할

```
portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── theme.js        # 다크 모드
│   ├── nav.js          # 햄버거, 스크롤 탑, 네비 배경
│   ├── reveal.js       # 스크롤 애니메이션
│   ├── typing.js       # 타자기 효과
│   ├── projects.js     # GitHub API, 상태 표시, 언어 필터
│   ├── skills.js       # 기술 버튼 설명, 관련 프로젝트
│   └── contact.js      # 폼 검증, 전송
└── images/
    ├── profile.jpg
    └── screenshots/
```

| 파일 | 책임 (한 줄 설명) | 상태 객체 |
|---|---|---|
| `theme.js` | 라이트/다크 테마를 바꾸고 저장·복원한다 | `themeState` |
| `nav.js` | 햄버거 메뉴, 스크롤 위치에 따른 네비 배경·맨 위 버튼을 다룬다 | (스크롤 위치 `window.scrollY`) |
| `reveal.js` | 화면에 들어온 요소에 `.visible`을 붙여 나타나게 한다 | - |
| `typing.js` | Hero 문구를 한 글자씩 쓰고 지운다 | `typingState` |
| `projects.js` | GitHub 저장소를 불러와 카드와 필터를 그린다 | `projectsState` |
| `skills.js` | 기술 버튼에 따라 설명과 관련 프로젝트를 그린다 | `skillState` |
| `contact.js` | 폼을 검사하고 Formspree로 전송한다 | `contactState` |

모든 스크립트는 `defer`로 연결했고, `var` 없이 `const`/`let`만 사용했으며, `onclick`과 인라인 `style`은 쓰지 않았습니다.

---

## 4. 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/desktop.jpeg) | ![모바일 화면](images/mobile.jpeg) | ![다크 모드 화면](images/dark.jpeg) |

---

## 5. 학습 내용 정리 (스스로 설명하기)

### 5-1. HTML 시맨틱 태그를 왜 사용하는가? 나는 어떤 기준으로 구조를 설계했는가?

**시맨틱 태그란?**
`<div>`처럼 이름만 봐서는 역할을 알 수 없는 태그 대신, `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`처럼 **이름 자체가 "이 부분이 무슨 역할인지" 알려주는 태그**입니다.

**왜 사용할까?**

1. **사람이 읽기 쉽습니다.** `<footer>`를 보면 맨 아래 영역임을 바로 알 수 있습니다.
2. **기계도 이해합니다.** 화면 읽기 프로그램은 "메뉴로 건너뛰기", "본문으로 건너뛰기"를 시맨틱 태그를 보고 합니다. 검색 엔진도 어디가 본문인지 파악합니다.
3. **유지보수가 쉽습니다.** 구조를 고칠 때 어디를 만져야 할지 금방 찾을 수 있습니다.

**나의 구조 설계 기준 (요약)**

- 모든 화면에서 맨 위에 있는 소개·이동 영역은 → `<header>`
- 다른 곳으로 이동하는 링크 모음은 → `<nav>`
- 페이지에서 **하나만** 있는 핵심 내용은 → `<main>`
- 주제가 다른 덩어리(제목 `<h2>`가 있는 것)는 → `<section>`
- 따로 떼어놔도 의미가 통하는 독립된 내용(프로젝트 카드)은 → `<article>`
- 맨 아래 마무리 정보(저작권, 링크)는 → `<footer>`

| 영역 | 사용한 태그 |
|---|---|
| 맨 위 | `<header>` |
| 메뉴 | `<nav>` |
| 핵심 내용 | `<main>` |
| Hero, About, Skills, Projects, Contact | `<section>` (각각 `id` 부여) |
| 프로젝트 카드 (JS가 생성) | `<article>` |
| 맨 아래 | `<footer>` |

그 밖에 지킨 규칙은 다음과 같습니다.

- 메뉴의 앵커 링크(`href="#about"`)와 섹션의 `id="about"`을 짝지었습니다.
- 모든 이미지에 내용을 설명하는 `alt`를 넣었습니다.
- 폼의 `<label for="email">`과 `<input id="email">`을 짝지어, 라벨을 눌러도 입력칸이 선택되게 했습니다.
- 제목 태그는 `h1`(사이트에서 하나) → `h2`(섹션) → `h3`(카드) 순서로 썼습니다.

---

### 5-2. Flexbox와 Grid의 차이, 그리고 언제 선택하는가?

**한 줄 요약**

- **Flexbox = 한 방향(한 줄)으로 늘어놓기**
- **Grid = 가로세로 칸(격자)으로 나누기**

| | Flexbox | Grid |
|---|---|---|
| 방향 | 1차원 (가로 **또는** 세로) | 2차원 (가로 **와** 세로) |
| 기준 | 안의 **내용물 크기**에 맞춰 늘어남 | 먼저 **칸(틀)**을 만들고 내용을 채움 |
| 잘 맞는 곳 | 메뉴, 버튼 줄, 정렬 | 카드 목록, 사진첩 |

**내 프로젝트에서 컴포넌트별로 선택한 기준**

| 컴포넌트 | 선택 | 이유 |
|---|---|---|
| 네비게이션 (로고 왼쪽, 메뉴 오른쪽) | Flexbox | 한 줄 배치이고, `margin-right: auto`로 오른쪽으로 밀 수 있음 |
| 필터 버튼 줄, 기술 버튼 목록 | Flexbox (`flex-wrap`) | 개수가 달라져도 한 줄로 놓다가 넘치면 줄바꿈 |
| 카드 한 장의 내부 (제목·설명·링크) | Flexbox (세로) | 위에서 아래로 쌓고, 설명이 남는 공간을 차지 |
| 폼의 입력칸 묶음 | Flexbox (세로) | 라벨, 입력칸, 에러 문구를 세로로 나열 |
| **프로젝트 카드 목록** | **Grid** | 여러 줄·여러 칸의 격자 |

```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
```

- `minmax(280px, 1fr)`: 카드는 최소 280px, 여유가 있으면 똑같이 나눠 가집니다.
- `auto-fit`: 화면이 좁으면 칸 수를 줄이고(1열), 넓으면 늘립니다. 그래서 카드 목록은 미디어 쿼리 없이도 반응합니다.

**선택 기준**: "한 줄로 늘어놓나?" → Flexbox. "칸을 나눠서 격자로 놓나?" → Grid. 둘은 함께 씁니다. (카드 전체 배치는 Grid, 카드 안 정렬은 Flexbox)

---

### 5-3. `querySelector`로 DOM을 선택하고 `addEventListener`로 이벤트를 연결하는 흐름

**기본 흐름은 항상 3단계입니다.**

```
① 선택하기  →  ② 이벤트 연결하기  →  ③ 일어난 일 처리하기
```

`js/nav.js`의 햄버거 메뉴가 그대로 이 흐름입니다.

```js
// ① 선택: 화면에서 요소를 찾아 변수에 담는다
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

// ② 연결: "클릭하면 이 함수를 실행해"라고 등록한다
hamburger.addEventListener('click', () => {
  // ③ 처리: active 클래스를 넣었다 뺐다 한다 (toggle)
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});
```

| 도구 | 하는 일 |
|---|---|
| `querySelector('#id')` / `('.클래스')` | 조건에 맞는 **첫 번째** 요소 하나를 찾는다 |
| `querySelectorAll('.클래스')` | 조건에 맞는 **모든** 요소를 찾는다 (→ `forEach`로 순회) |
| `addEventListener('click', 함수)` | 이벤트가 일어나면 함수를 실행하도록 **등록**한다 |
| `classList.add / remove / toggle` | 클래스를 넣기 / 빼기 / 있으면 빼고 없으면 넣기 |
| `textContent` / `innerHTML` | 요소 안의 글자 / HTML을 바꾼다 |

**왜 `onclick` 대신 `addEventListener`를 쓸까?**
HTML에는 **구조**만, JavaScript 파일에는 **동작**만 두어 역할이 섞이지 않습니다. 한 요소에 여러 동작을 등록할 수 있고, 어떤 동작이 어디 연결됐는지 JS 파일 한 곳에서 찾을 수 있습니다.

**`event.preventDefault()`는 왜?**
폼은 제출하면 브라우저가 페이지를 새로고침합니다. 그러면 에러 문구가 사라지므로, `submit`에서 `event.preventDefault()`로 기본 동작을 막고 내가 만든 검사를 먼저 실행합니다.

**개별 연결과 이벤트 위임의 차이**

| | 개별 연결 | 이벤트 위임 |
|---|---|---|
| 방법 | 요소마다 `addEventListener` | 부모 한 곳에 연결하고 `event.target.closest(...)`로 누른 요소를 확인 |
| 쓴 곳 | 햄버거, 메뉴 링크, 기술 버튼처럼 **처음부터 HTML에 있는 요소** (`forEach`로 연결) | **언어 필터 버튼** (`projects.js`) |
| 이유 | 요소가 사라지지 않으니 하나씩 연결해도 충분 | 필터 버튼은 **화면을 다시 그릴 때마다 새로 만들어져서** 옛 버튼에 연결한 이벤트가 사라짐. 사라지지 않는 부모(필터 줄)가 대신 클릭을 받음 |

```js
projectsFilterBar.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;                       // 버튼이 아닌 곳을 눌렀으면 무시
  setProjectsState({ selectedLanguage: button.dataset.language });
});
```

**사용한 이벤트**

| 이벤트 | 사용한 곳 |
|---|---|
| `click` | 햄버거, 다크 모드 토글, 스크롤 탑, 필터 버튼, 기술 버튼, 재시도 버튼 |
| `scroll` | 네비게이션 배경 변경, 스크롤 탑 버튼 표시 |
| `input`, `blur` | 폼 입력 중 / 칸을 벗어날 때 검증 |
| `submit` | 폼 제출 |

---

### 5-4. 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)는 왜 필요하고 어떻게 쓰는가?

#### 화살표 함수 `=>`
`function`보다 짧게 쓰는 함수 문법입니다. 이벤트 처리나 `map`, `filter`처럼 **짧은 함수를 자주 넘길 때** 코드가 간결해집니다.

```js
const double = (n) => n * 2;
```

#### 구조분해 할당
객체에서 **필요한 값만 꺼내 바로 변수로 만드는** 문법입니다. `repo.name`, `repo.html_url`처럼 같은 `repo.`을 반복하지 않아도 됩니다.

```js
const { name, description, html_url, stargazers_count } = repo;
```

#### `map` / `filter` / `forEach`

| 메서드 | 하는 일 | 결과 |
|---|---|---|
| `map` | 하나씩 바꾼다 | 같은 개수의 새 배열 |
| `filter` | 조건에 맞는 것만 남긴다 | 같거나 더 적은 새 배열 |
| `forEach` | 하나씩 일을 시킨다 | 반환값 없음 |

**map/filter가 카드 생성으로 이어지는 흐름 (`projects.js`)**

GitHub에서 받은 저장소 배열을 `filter`로 **원하는 것만 골라내고**(포크 제외, 선택한 언어만), 남은 것을 `map`으로 **카드 HTML 하나씩으로 바꾼** 뒤, `join('')`으로 하나의 문자열로 합쳐 `innerHTML`에 넣습니다. 저장소가 몇 개든, 필터가 무엇이든 같은 코드가 카드를 만듭니다.

```js
const getVisibleRepos = () => {
  const { repos, selectedLanguage } = projectsState;
  if (selectedLanguage === ALL_LANGUAGES) return repos;
  return repos.filter((repo) => getLanguage(repo) === selectedLanguage);   // filter: 고르기
};

projectsGrid.innerHTML = getVisibleRepos().map(createCardHtml).join('');   // map: 카드로 바꾸기
```

```js
const createCardHtml = (repo) => {
  const { name, description, html_url, stargazers_count } = repo;          // 구조분해
  return `
    <article class="card reveal">
      <h3 class="card-title">${escapeHtml(name)}</h3>
      <p class="card-desc">${escapeHtml(description ?? '설명이 없습니다.')}</p>
      ...
    </article>
  `;                                                                       // 템플릿 리터럴
};
```

- **템플릿 리터럴**(백틱 `` ` ``과 `${값}`)은 문자열 안에 변수를 끼워 넣어 HTML을 만들 때 편합니다.
- `escapeHtml`은 GitHub에서 온 글자 속 `<`, `>` 등을 안전한 글자로 바꿔, 태그로 실행되는 것을 막습니다.
- `forEach`는 `querySelectorAll`로 찾은 여러 요소에 같은 이벤트를 연결할 때 씁니다.

---

### 5-5. `fetch`와 `async/await`로 비동기 데이터를 가져오고, 로딩/성공/실패 상태를 UI로 어떻게 표현했는가?

**비동기란?** 인터넷에서 데이터를 가져오는 일은 시간이 걸리므로, 화면이 멈추지 않게 "요청해 두고 답이 오면 이어서 처리"하는 방식입니다.

- `fetch(주소)`: 서버에 **요청**
- `await`: 답이 올 때까지 **기다렸다가** 다음 줄로 (화면은 멈추지 않음)
- `async`: 함수 안에서 `await`를 쓰겠다는 표시
- `try / catch`: 실패해도 프로그램이 멈추지 않고 에러 처리 코드로 넘어감

```js
const loadProjects = async () => {
  setProjectsState({ status: 'loading', repos: [], errorHint: '' });  // 1) 로딩 시작

  try {
    const response = await fetch(GITHUB_API_URL);                     // 2) 요청하고 기다림
    if (!response.ok) {                                               // 3) 403, 404 같은 실패 응답
      throw new Error(String(response.status));
    }
    const repos = await response.json();                              // 4) JS 데이터로 변환
    const myRepos = repos.filter((repo) => !repo.fork);               //    포크한 저장소는 제외
    setProjectsState({
      status: myRepos.length > 0 ? 'success' : 'empty',               // 5) 성공 또는 빈 상태
      repos: myRepos,
    });
  } catch (error) {
    setProjectsState({ status: 'error', errorHint: getErrorHint(error) });  // 6) 실패
  }
};
```

> `fetch`는 403이나 404여도 에러를 던지지 않기 때문에, `response.ok`를 직접 확인하고 `throw`로 `catch`에 넘깁니다.

**상태 전이 (성공/실패 분기)**

```
loading ──┬─ 응답 OK & 저장소 1개 이상 ──→ success
          ├─ 응답 OK & 저장소 0개      ──→ empty
          └─ 응답 실패 / 네트워크 오류  ──→ error ──[다시 시도 클릭]──→ loading
```

**상태별 화면**

| `status` | 언제? | 화면 |
|---|---|---|
| `loading` | 요청 직후 | 스피너 + "로딩 중..." |
| `success` | 저장소가 1개 이상 | 필터 버튼 + 카드 목록 |
| `empty` | 저장소가 0개 | "표시할 프로젝트가 없습니다." |
| `error` | 요청 실패 | "프로젝트를 불러올 수 없습니다." + 안내 문구 + **[다시 시도]** 버튼 |

**에러 종류별 안내 문구** (`getErrorHint`)

| 실패 상황 | 화면에 나오는 안내 |
|---|---|
| 403 (인증 없는 요청 시간당 60회 제한) | "GitHub 요청 횟수 제한(시간당 60회)에 걸렸어요. 잠시 뒤에 다시 시도해 주세요." |
| 404 (사용자 없음) | "GitHub 사용자를 찾을 수 없어요. 아이디가 맞는지 확인해 주세요." |
| 그 밖의 실패 (인터넷 끊김 등) | "인터넷 연결을 확인하고 다시 시도해 주세요." |

**공통 패턴**: Projects, Skills, 폼은 모두 **하나의 `status` 값을 기준으로 화면을 정합니다.** 한 번에 하나의 상태만 가지므로 "로딩 문구와 에러 문구가 동시에 보이는" 일이 생기지 않습니다. Skills는 `projectsState.status`를 읽어 같은 방식으로 "불러오는 중 / 불러오지 못함 / 목록"을 보여 줍니다.

---

### 5-6. "하나의 기능"을 위해 이벤트 → 상태 변경 → DOM 업데이트는 어떻게 연결되는가?

**핵심 아이디어**
화면을 이리저리 직접 고치지 않고, **"지금 상태가 무엇인지"를 하나의 값으로 두고, 그 값을 보고 화면을 그립니다.**

```
사용자가 뭔가 한다   →   상태 값이 바뀐다    →   상태를 보고 화면을 다시 그린다
   (이벤트)                (상태 변경)              (DOM 업데이트 = 렌더링)
```

상태가 한곳에 있으면 "상태가 이 값이면 화면은 항상 이렇다"가 보장되어 버그가 줄어듭니다. (이 방식은 React의 상태-렌더링 흐름의 기초입니다.)

**기능별 상태 객체와 렌더 경로**

| 사용자 행동 (이벤트) | 상태를 바꾸는 곳 | 상태 객체 | 바뀌는 값 | 화면을 그리는 함수 | 화면에서 일어나는 일 |
|---|---|---|---|---|---|
| 🌙 버튼 클릭 | `setTheme()` | `themeState` | `theme` | `renderTheme()` | `<html>`의 `data-theme`, 버튼 아이콘이 바뀌고 전체 색이 전환됨. 값은 localStorage에 저장 |
| 페이지 열림 / [다시 시도] | `loadProjects()` → `setProjectsState()` | `projectsState` | `status`, `repos` | `renderProjects()` | 로딩 → 카드 / 빈 상태 / 에러 |
| 필터 버튼 클릭 | `setProjectsState()` | `projectsState` | `selectedLanguage` | `renderProjects()` → `renderFilterBar()` | 선택한 언어의 카드만 표시, 선택된 버튼 강조 |
| 기술 버튼 클릭 | 클릭 처리 함수 | `skillState` | `selectedSkill` | `renderSkills()` | 설명과 관련 프로젝트 표시 (다시 누르면 닫힘) |
| 폼 입력 / 칸 벗어남 | `updateFieldError()` | `contactState` | `errors` | `renderField()` | 에러 문구와 빨간 테두리 표시/숨김 |
| 폼 제출 | `setStatus()` | `contactState` | `status` | `renderStatus()` | 전송 중 / 성공 / 실패 메시지, 버튼 잠금 |
| 타이머(`setTimeout`) | `typingStep()` | `typingState` | `charIndex`, `isDeleting` | `renderTyping()` | Hero 글자가 한 글자씩 쓰이고 지워짐 |

**다크 모드 예시**

| 단계 | 내용 |
|---|---|
| 이벤트 | 테마 토글 버튼 `click` |
| 상태 변경 | `themeState.theme`이 `light` ↔ `dark` |
| DOM 업데이트 | `data-theme` 속성 변경 → CSS 변수가 전환 → 전체 화면 스타일 변경 |

**모든 흐름에서 공통으로 지킨 규칙**

1. 이벤트 처리 함수는 **상태만 바꾸고**, 화면 그리기는 별도의 **렌더링 함수**가 맡습니다.
2. 스타일 변경은 `style="..."`을 쓰지 않고 **클래스(`classList`)**로 합니다.
3. 상태는 `xxxState` 객체 한곳에 두고, 화면은 그 상태를 보고 그립니다.

---

## 6. 설계 노트

### 6-1. 왜 모바일 퍼스트로 작성했는가? (퍼포먼스 관점)

작은 화면용 스타일을 **기본값**으로 먼저 쓰고, 화면이 넓어질 때만 `@media (min-width: ...)`로 규칙을 **덧붙이는** 방식입니다.

1. **모바일은 CPU와 네트워크가 상대적으로 약합니다.** 기본 규칙이 단순하면 처음 화면을 그릴 때 처리할 규칙이 적어, 느린 기기에서 첫 화면이 가볍게 그려집니다.
2. **덮어쓰기가 줄어듭니다.** 데스크톱 기준으로 먼저 쓰고 `max-width`로 모바일을 고치면, 모바일에서 큰 화면용 규칙을 적용했다가 다시 되돌리는 일이 생깁니다. 모바일 퍼스트는 필요한 규칙만 위에 얹으므로 불필요한 계산이 적습니다. (실제 차이는 이 사이트 규모에서는 크지 않지만 구조적으로 낭비가 없습니다.)
3. **CSS가 짧고 유지보수가 쉽습니다.** 큰 화면에서 바뀌는 부분만 `@media` 안에 모이므로 "무엇이 달라지는지"가 한눈에 보입니다.
4. 웹 이용의 상당 부분이 모바일이므로, **가장 제약이 많은 환경부터 만족시킨 뒤** 확장하는 쪽이 안전합니다.

### 6-2. 브레이크포인트와 의도

| 브레이크포인트 | 의도 | 바뀌는 것 |
|---|---|---|
| 기본 (모바일) | 좁은 화면에서도 읽기 쉽게 | 햄버거 + 숨겨진 메뉴, About 세로 배치, 카드 1열 |
| **768px** (태블릿) | 가로 공간이 생겼으니 한눈에 보이게 | 햄버거 숨김 + 가로 메뉴, About 가로 배치, 폼을 카드 모양으로, 양옆 여백 `2rem` |
| **1024px** (데스크톱) | 아주 넓은 화면을 알맞게 | 더 큰 Hero 글씨, 양옆 여백 `3rem`, 카드 최소 폭 `300px` |

### 6-3. CSS 변수 구조

`:root`에 **색 / 글꼴 / 간격 / 모양** 네 그룹으로 정의했습니다. 다크 모드는 `[data-theme="dark"]`에서 **같은 이름의 색 변수 값만** 바꿉니다. 그래서 JS는 `<html>`의 `data-theme`만 바꾸고, 색 전환은 CSS가 처리합니다. `--gutter`(양옆 여백)는 브레이크포인트마다 값만 바꿔서 여러 곳에 한 번에 반영합니다.

### 6-4. 인터랙션 트리거 조건

| 인터랙션 | 트리거 | 동작 |
|---|---|---|
| 햄버거 메뉴 | 햄버거 버튼 `click` | 메뉴와 버튼에 `active` 클래스 toggle |
| 메뉴 닫기 | 메뉴 링크 `click` | `active` 제거 |
| 부드러운 스크롤 | 메뉴 링크 `click` | CSS `scroll-behavior: smooth`로 해당 섹션까지 부드럽게 이동 |
| 네비 배경 변경 | `scroll` 이벤트, `scrollY >= 60` | 헤더에 `scrolled` 클래스 |
| 스크롤 탑 버튼 | `scroll` 이벤트, `scrollY >= 300` / 버튼 `click` | `show` 클래스 / `scrollTo({ top: 0, behavior: 'smooth' })` |
| 스크롤 애니메이션 | 요소가 화면에 20%(threshold 0.2) 이상 보일 때 | `visible` 클래스 (한 번만) |
| 다크 모드 | 토글 버튼 `click` | `data-theme` 변경 + localStorage 저장 |

### 6-5. 다크 모드 초기 테마 선택 우선순위

```
1순위: 내가 직접 고른 값 (localStorage의 'theme')
   ↓ 없으면
2순위: 컴퓨터의 다크 모드 설정 (prefers-color-scheme)
   ↓ 그것도 없으면
기본값: light
```

내가 직접 고른 선택이 시스템 설정보다 우선합니다. 저장된 선택이 없을 때만 시스템 설정이 바뀌는 것을 따라갑니다.

### 6-6. 폼 검증 규칙과 제출 상태

| 칸 | 규칙 | 에러 문구 |
|---|---|---|
| 이름 | 비어 있으면 안 됨 / 2글자 이상 | "이름을 입력해 주세요." / "이름은 2글자 이상 입력해 주세요." |
| 이메일 | 비어 있으면 안 됨 / 이메일 형식 | "이메일을 입력해 주세요." / "올바른 이메일 형식이 아닙니다." |
| 메시지 | 비어 있으면 안 됨 / 10글자 이상 | "메시지를 입력해 주세요." / "메시지는 10글자 이상 입력해 주세요." |

| 검증 시점 | 동작 |
|---|---|
| 칸을 벗어날 때 (`blur`) | 그 칸을 한 번 검사 |
| 입력할 때 (`input`) | 이미 에러가 떠 있는 칸은 고치는 즉시 다시 검사해서 에러를 지움 |
| 제출할 때 (`submit`) | 세 칸을 모두 검사, 하나라도 틀리면 전송하지 않고 첫 번째 틀린 칸으로 이동 |

제출 상태: `idle` → `sending`(버튼 잠금) → `success`(초록 메시지, 폼 비움) 또는 `error`(빨간 메시지)

---

## 7. 실행 방법

1. 저장소를 내려받습니다. `git clone https://github.com/sang-i-kim/portfolio.git`
2. VS Code로 폴더를 엽니다.
3. `index.html`에서 마우스 오른쪽 → **Open with Live Server**를 누릅니다.

## 8. 배포 방법 (GitHub Pages)

1. GitHub 저장소 → **Settings** → **Pages**
2. Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 선택하고 **Save**
3. 잠시 뒤 위의 배포 URL로 접속할 수 있습니다.

## 9. 참고 사항과 한계

- GitHub API는 로그인 없이 시간당 60회까지만 호출할 수 있어, 짧은 시간에 새로고침을 반복하면 에러 화면(403)이 나올 수 있습니다. 잠시 기다렸다가 **다시 시도** 버튼을 누르면 됩니다.
- Skills의 "그 기술로 만든 프로젝트"는 GitHub가 저장소마다 알려주는 **주 언어(가장 많은 코드 언어 하나)** 기준입니다. HTML·CSS·JS를 함께 쓴 저장소는 그중 하나의 기술에만 나타납니다. 저장소마다 언어를 따로 조회하면 API 호출 제한에 쉽게 걸려 사용하지 않았습니다.
- 다크 모드로 저장한 뒤 새로고침하면 아주 잠깐 밝은 화면이 보일 수 있습니다. 스크립트를 `defer`로 불러 HTML을 먼저 그린 뒤 실행하기 때문입니다.
- 최신 Chrome 브라우저에서 확인했습니다.