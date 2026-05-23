# 동물 캐릭터 자판기 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 10개의 성격 질문에 답하면 9종 동물 캐릭터 중 하나를 점수 합산으로 결과로 주고, Canvas API로 공유 PNG 카드를 생성하는 순수 HTML/CSS/JS 웹앱을 만든다.

**Architecture:** 모든 화면(시작/질문/로딩/결과)을 하나의 index.html에 `<section>` 으로 구성하고, JS로 `display` 전환. 점수는 클라이언트 메모리에만 저장하며, 공유 이미지는 Canvas API로 생성해 PNG 다운로드한다.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+), Canvas API

---

## File Structure

| 파일 | 역할 |
|------|------|
| `index.html` | 전체 HTML 구조 — 4개 화면 섹션 |
| `style.css` | 파스텔 디자인, 애니메이션, 반응형 레이아웃 |
| `script.js` | 퀴즈 데이터, 점수 엔진, 화면 전환, Canvas 공유 카드 |

---

## Task 1: HTML 골격 구성

**Files:**
- Create: `index.html`

- [ ] **Step 1: index.html 작성**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>🎰 동물 캐릭터 자판기</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- 시작 화면 -->
  <section id="start-screen" class="screen active">
    <div class="card">
      <div class="title-emoji">🎰</div>
      <h1>동물 캐릭터 자판기</h1>
      <p class="subtitle">나는 어떤 동물일까?<br/>10개의 질문으로 알아보자!</p>
      <button id="start-btn" class="btn-primary">자판기 돌리기 🎲</button>
    </div>
  </section>

  <!-- 질문 화면 -->
  <section id="question-screen" class="screen">
    <div class="card">
      <div class="progress-wrap">
        <span id="progress-text">1 / 10</span>
        <div class="progress-bar">
          <div id="progress-fill"></div>
        </div>
      </div>
      <p id="question-text" class="question-text"></p>
      <div id="options-wrap" class="options-wrap"></div>
    </div>
  </section>

  <!-- 로딩 화면 -->
  <section id="loading-screen" class="screen">
    <div class="card">
      <div class="loading-emoji">🎰</div>
      <p class="loading-text">캐릭터 뽑는 중...</p>
      <div class="dots">
        <span></span><span></span><span></span>
      </div>
    </div>
  </section>

  <!-- 결과 화면 -->
  <section id="result-screen" class="screen">
    <div class="card result-card">
      <p class="result-label">당신의 동물 캐릭터는?</p>
      <div id="result-emoji" class="result-emoji"></div>
      <h2 id="result-name" class="result-name"></h2>
      <p id="result-slogan" class="result-slogan"></p>
      <p id="result-desc" class="result-desc"></p>
      <div id="result-tags" class="result-tags"></div>
      <p id="result-match" class="result-match"></p>
      <canvas id="share-canvas" width="600" height="800" style="display:none;"></canvas>
      <div class="result-buttons">
        <button id="share-btn" class="btn-primary">📷 결과 공유하기</button>
        <button id="retry-btn" class="btn-secondary">🔄 다시 하기</button>
      </div>
    </div>
  </section>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 2: 브라우저에서 열어 구조 확인**

```bash
open index.html
```

Expected: 흰 배경에 "동물 캐릭터 자판기" 텍스트와 버튼이 보임. 다른 섹션은 보이지 않음 (`.active` 클래스 없음).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add HTML skeleton with 4 screen sections"
```

---

## Task 2: 데이터 레이어 (script.js)

**Files:**
- Create: `script.js`

- [ ] **Step 1: 동물 데이터 + 질문 데이터 작성**

```js
const ANIMALS = {
  fox:    { emoji: '🦊', name: '여우',   slogan: '영리하고 눈치 빠른 전략가',       desc: '상황 파악이 빠르고 한발 앞서 생각하는 타입이에요. 말보다 관찰이 먼저고, 사람을 파악한 뒤 친해지는 편이죠. 때로는 너무 머리를 많이 써서 지칠 때도 있지만, 그만큼 믿을 수 있는 사람이에요.', tags: ['#눈치왕', '#분석형', '#신중함', '#전략적'], match: '🐰 토끼', bg: '#FFF0F5' },
  bear:   { emoji: '🐻', name: '곰',     slogan: '모두의 든든한 버팀목',            desc: '묵직하고 따뜻한 에너지로 주변을 안정시켜요. 말수는 적어도 진심이 담겨 있어서 사람들이 자연스럽게 기대게 되죠. 한번 믿으면 끝까지 곁에 있어주는 타입이에요.',         tags: ['#따뜻함', '#든든함', '#신뢰', '#보호자형'], match: '🐶 강아지', bg: '#FFF8E7' },
  cat:    { emoji: '🐱', name: '고양이', slogan: '감성 넘치는 자유로운 영혼',       desc: '겉은 쿨해 보여도 속은 섬세하고 감수성이 풍부해요. 혼자만의 시간을 소중히 여기고, 좋아하는 사람에게는 유독 따뜻하죠. 자기만의 세계가 뚜렷한 개성파예요.',           tags: ['#독립적', '#감성충', '#개성', '#미스터리'],  match: '🐨 코알라', bg: '#F0F4FF' },
  dog:    { emoji: '🐶', name: '강아지', slogan: '에너지 넘치는 긍정 바이러스',     desc: '항상 밝고 활기차서 주변에 활력을 불어넣어요. 사람을 좋아하고 관계에 진심이라 친구들이 많죠. 가끔 눈치 없이 직진하기도 하지만 그 솔직함이 매력이에요.',           tags: ['#활발함', '#긍정적', '#충성', '#에너지'],    match: '🐻 곰',    bg: '#FFFDE7' },
  lion:   { emoji: '🦁', name: '사자',   slogan: '타고난 리더, 카리스마의 화신',    desc: '자신감 넘치고 결단력이 강해서 자연스럽게 중심이 되는 타입이에요. 목표를 향해 거침없이 나아가고, 주변 사람들에게도 동기부여를 줘요. 강한 만큼 책임감도 강해요.', tags: ['#리더십', '#카리스마', '#결단력', '#당당함'], match: '🦊 여우',  bg: '#FFF3E0' },
  rabbit: { emoji: '🐰', name: '토끼',   slogan: '공감 능력 최강, 섬세한 감성러',  desc: '남의 감정을 잘 읽고 배려심이 깊어요. 조용하지만 존재 자체로 주변을 편안하게 만들죠. 상처도 잘 받지만, 그만큼 타인의 아픔도 잘 이해해요.',                     tags: ['#공감', '#섬세함', '#온화함', '#배려'],       match: '🦊 여우',  bg: '#FCE4EC' },
  wolf:   { emoji: '🐺', name: '늑대',   slogan: '깊은 신념을 가진 고독한 사색가', desc: '혼자서도 충분히 강하고, 자신만의 철학이 뚜렷해요. 무리보다 혼자를 선호하지만, 한번 인정한 사람에게는 끝없이 충직하죠. 겉으로 드러내지 않을 뿐 내면은 누구보다 뜨거워요.', tags: ['#고독', '#신념', '#깊은사고', '#독립'],    match: '🐱 고양이', bg: '#EDE7F6' },
  otter:  { emoji: '🦦', name: '수달',   slogan: '어디서나 웃음 폭탄, 분위기 메이커', desc: '유머 감각이 탁월하고 어떤 상황에서도 분위기를 살리는 재주가 있어요. 사람들과 어울리는 걸 좋아하고 에너지가 넘쳐서 함께 있으면 시간 가는 줄 모르죠.',        tags: ['#유머', '#사교적', '#활기', '#분위기메이커'], match: '🐶 강아지', bg: '#E0F7FA' },
  koala:  { emoji: '🐨', name: '코알라', slogan: '느긋하고 여유로운 평화주의자',    desc: '급하지 않고 자기 페이스대로 살아가는 타입이에요. 욕심이 없고 소소한 것에서 행복을 찾죠. 갈등을 싫어하고 모두와 사이좋게 지내려 하는 평화로운 영혼이에요.',     tags: ['#여유', '#낙천적', '#평화', '#힐링'],         match: '🐱 고양이', bg: '#E8F5E9' },
};

const QUESTIONS = [
  {
    text: '주말에 뭐 하고 싶어?',
    options: [
      { label: '집에서 혼자 쉰다',    scores: { cat: 2, wolf: 2 } },
      { label: '친구들이랑 논다',      scores: { dog: 2, otter: 2 } },
      { label: '취미 활동을 즐긴다',   scores: { fox: 2, rabbit: 2 } },
      { label: '어딘가 여행을 간다',   scores: { lion: 2, bear: 2 } },
    ],
  },
  {
    text: '친구가 고민을 털어놓으면?',
    options: [
      { label: '조용히 들어준다',        scores: { rabbit: 2, koala: 2 } },
      { label: '해결책을 찾아준다',      scores: { fox: 2, lion: 2 } },
      { label: '같이 공감해준다',        scores: { dog: 2, bear: 2 } },
      { label: '유머로 분위기를 풀어준다', scores: { otter: 2, cat: 2 } },
    ],
  },
  {
    text: '나를 한마디로 표현하면?',
    options: [
      { label: '분위기 메이커',   scores: { otter: 2, dog: 2 } },
      { label: '든든한 버팀목',   scores: { bear: 2, lion: 2 } },
      { label: '감성충',          scores: { cat: 2, wolf: 2 } },
      { label: '전략가',          scores: { fox: 2, rabbit: 2 } },
    ],
  },
  {
    text: '처음 만난 사람에게 나는?',
    options: [
      { label: '먼저 말을 건다',      scores: { otter: 2, dog: 2 } },
      { label: '관찰하다 천천히 친해진다', scores: { fox: 2, cat: 2 } },
      { label: '따뜻하게 맞아준다',   scores: { bear: 2, rabbit: 2 } },
      { label: '존재감으로 압도한다', scores: { lion: 2, wolf: 2 } },
    ],
  },
  {
    text: '스트레스받으면?',
    options: [
      { label: '혼자 삭힌다',          scores: { wolf: 2, cat: 2 } },
      { label: '수다 떨며 푼다',        scores: { otter: 2, dog: 2 } },
      { label: '맛있는 거 먹는다',     scores: { bear: 2, koala: 2 } },
      { label: '운동이나 활동으로 푼다', scores: { lion: 2, fox: 2 } },
    ],
  },
  {
    text: '나의 계획 스타일은?',
    options: [
      { label: '철저하게 미리 짠다',         scores: { fox: 2, lion: 2 } },
      { label: '대충 흐름에 맡긴다',         scores: { koala: 2, dog: 2 } },
      { label: '상황에 따라 유동적으로 한다', scores: { cat: 2, otter: 2 } },
      { label: '목표만 정하고 즉흥으로 간다', scores: { wolf: 2, rabbit: 2 } },
    ],
  },
  {
    text: '갈등이 생기면?',
    options: [
      { label: '직접 얘기한다',      scores: { lion: 2, dog: 2 } },
      { label: '피하고 싶다',        scores: { koala: 2, rabbit: 2 } },
      { label: '냉정하게 분석한다',  scores: { fox: 2, wolf: 2 } },
      { label: '감정적으로 표현한다', scores: { cat: 2, bear: 2 } },
    ],
  },
  {
    text: '내가 추구하는 삶은?',
    options: [
      { label: '안정적이고 편안한 삶',    scores: { bear: 2, koala: 2 } },
      { label: '자유롭고 독립적인 삶',    scores: { cat: 2, wolf: 2 } },
      { label: '화려하고 주목받는 삶',    scores: { lion: 2, otter: 2 } },
      { label: '알차고 의미 있는 삶',     scores: { fox: 2, rabbit: 2 } },
    ],
  },
  {
    text: '친구들이 나를 어떻게 볼까?',
    options: [
      { label: '재밌고 유쾌한 사람',    scores: { otter: 2, dog: 2 } },
      { label: '믿음직한 사람',          scores: { bear: 2, lion: 2 } },
      { label: '신비롭고 독특한 사람',   scores: { cat: 2, wolf: 2 } },
      { label: '야무지고 똑똑한 사람',   scores: { fox: 2, rabbit: 2 } },
    ],
  },
  {
    text: '나에게 가장 소중한 것은?',
    options: [
      { label: '자유',           scores: { wolf: 2, cat: 2 } },
      { label: '사람들과의 관계', scores: { dog: 2, bear: 2 } },
      { label: '성취와 목표',    scores: { lion: 2, fox: 2 } },
      { label: '평온함과 여유',  scores: { koala: 2, rabbit: 2 } },
    ],
  },
];
```

- [ ] **Step 2: 브라우저 콘솔에서 데이터 확인**

```bash
open index.html
```

브라우저 콘솔(F12)에서 실행:
```js
console.log(Object.keys(ANIMALS).length); // 9
console.log(QUESTIONS.length);            // 10
console.log(QUESTIONS[0].options[0]);     // { label: '집에서 혼자 쉰다', scores: { cat: 2, wolf: 2 } }
```

Expected: 9, 10, 객체 출력

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "feat: add animal data and questions data layer"
```

---

## Task 3: CSS 기본 스타일

**Files:**
- Create: `style.css`

- [ ] **Step 1: style.css 작성**

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Noto Sans KR', sans-serif;
  background: linear-gradient(135deg, #FFE4F0 0%, #FFF0C8 50%, #E4F0FF 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* 화면 전환 */
.screen { display: none; width: 100%; max-width: 480px; }
.screen.active { display: flex; justify-content: center; align-items: center; }

/* 카드 */
.card {
  background: #fff;
  border-radius: 28px;
  padding: 40px 32px;
  width: 100%;
  box-shadow: 0 8px 40px rgba(255, 180, 210, 0.25);
  text-align: center;
}

/* 시작 화면 */
.title-emoji { font-size: 72px; margin-bottom: 12px; }
h1 { font-size: 28px; font-weight: 900; color: #333; margin-bottom: 8px; }
.subtitle { font-size: 15px; color: #999; line-height: 1.6; margin-bottom: 32px; }

/* 버튼 */
.btn-primary {
  background: linear-gradient(135deg, #FF8FAB, #FFBE0B);
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 16px 40px;
  font-size: 17px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
  box-shadow: 0 4px 16px rgba(255, 143, 171, 0.4);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255, 143, 171, 0.5); }
.btn-primary:active { transform: translateY(0); }

.btn-secondary {
  background: #f5f5f5;
  color: #666;
  border: none;
  border-radius: 50px;
  padding: 14px 32px;
  font-size: 15px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-secondary:hover { background: #ebebeb; }

/* 진행률 바 */
.progress-wrap { margin-bottom: 24px; }
#progress-text { font-size: 13px; color: #bbb; display: block; margin-bottom: 8px; }
.progress-bar {
  width: 100%;
  height: 8px;
  background: #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
}
#progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #FF8FAB, #FFBE0B);
  border-radius: 8px;
  transition: width 0.4s ease;
  width: 10%;
}

/* 질문 텍스트 */
.question-text {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin-bottom: 28px;
  line-height: 1.5;
}

/* 선택지 */
.options-wrap { display: flex; flex-direction: column; gap: 12px; }
.option-btn {
  background: #FFF7FB;
  border: 2px solid #FFD6E7;
  border-radius: 16px;
  padding: 14px 20px;
  font-size: 15px;
  font-weight: 500;
  font-family: inherit;
  color: #555;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s, border-color 0.15s, transform 0.1s;
}
.option-btn:hover {
  background: #FFE8F3;
  border-color: #FF8FAB;
  transform: translateX(4px);
}

/* 로딩 화면 */
.loading-emoji { font-size: 72px; margin-bottom: 16px; animation: bounce 0.8s infinite alternate; }
.loading-text { font-size: 20px; font-weight: 700; color: #555; margin-bottom: 20px; }
.dots { display: flex; justify-content: center; gap: 8px; }
.dots span {
  width: 10px; height: 10px;
  background: #FF8FAB;
  border-radius: 50%;
  animation: dot-pulse 1.2s infinite;
}
.dots span:nth-child(2) { animation-delay: 0.2s; }
.dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce { from { transform: translateY(0); } to { transform: translateY(-12px); } }
@keyframes dot-pulse { 0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1.2); } }

/* 결과 화면 */
.result-label { font-size: 14px; color: #bbb; margin-bottom: 8px; }
.result-emoji { font-size: 88px; margin: 8px 0; }
.result-name { font-size: 32px; font-weight: 900; color: #333; margin-bottom: 6px; }
.result-slogan { font-size: 16px; font-weight: 700; color: #FF8FAB; margin-bottom: 16px; }
.result-desc { font-size: 14px; color: #666; line-height: 1.8; margin-bottom: 20px; text-align: left; }
.result-tags { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 16px; }
.result-tags span {
  background: #FFF0F8;
  color: #FF8FAB;
  border-radius: 50px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 700;
}
.result-match { font-size: 14px; color: #aaa; margin-bottom: 28px; }
.result-match strong { color: #555; }
.result-buttons { display: flex; flex-direction: column; gap: 12px; }
```

- [ ] **Step 2: 브라우저에서 시각 확인**

```bash
open index.html
```

Expected: 파스텔 그라데이션 배경, 흰 카드, "자판기 돌리기" 버튼이 핑크 그라데이션으로 표시됨.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add pastel cute CSS styles and animations"
```

---

## Task 4: 퀴즈 엔진 — 시작 & 질문 진행

**Files:**
- Modify: `script.js` (ANIMALS, QUESTIONS 데이터 아래에 추가)

- [ ] **Step 1: 상태 변수 + 화면 전환 함수 추가**

```js
// --- 상태 ---
let currentIndex = 0;
let scores = {};

function resetScores() {
  scores = {};
  Object.keys(ANIMALS).forEach(k => { scores[k] = 0; });
}

// --- 화면 전환 ---
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
```

- [ ] **Step 2: showQuestion 함수 추가**

```js
function showQuestion(index) {
  const q = QUESTIONS[index];
  document.getElementById('progress-text').textContent = `${index + 1} / ${QUESTIONS.length}`;
  document.getElementById('progress-fill').style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;
  document.getElementById('question-text').textContent = q.text;

  const wrap = document.getElementById('options-wrap');
  wrap.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt.label;
    btn.addEventListener('click', () => handleAnswer(opt.scores));
    wrap.appendChild(btn);
  });
}
```

- [ ] **Step 3: handleAnswer + 시작 이벤트 연결**

```js
function handleAnswer(optionScores) {
  Object.entries(optionScores).forEach(([animal, pts]) => {
    scores[animal] += pts;
  });
  currentIndex++;
  if (currentIndex < QUESTIONS.length) {
    showQuestion(currentIndex);
  } else {
    showLoading();
  }
}

function startQuiz() {
  resetScores();
  currentIndex = 0;
  showScreen('question-screen');
  showQuestion(0);
}

document.getElementById('start-btn').addEventListener('click', startQuiz);
```

- [ ] **Step 4: 브라우저에서 클릭 흐름 확인**

```bash
open index.html
```

Expected:
- "자판기 돌리기" 클릭 → 질문 화면으로 전환
- 진행률 바 "1 / 10" 표시
- 선택지 클릭 → 다음 질문으로 이동
- 10번째 질문 선택 후 아무 반응 없음 (showLoading 미구현 — 다음 Task에서 처리)

- [ ] **Step 5: Commit**

```bash
git add script.js
git commit -m "feat: add quiz engine with question navigation and scoring"
```

---

## Task 5: 로딩 화면 & 결과 계산

**Files:**
- Modify: `script.js` (handleAnswer 위에 추가)

- [ ] **Step 1: showLoading + calculateResult 추가**

```js
function showLoading() {
  showScreen('loading-screen');
  setTimeout(showResult, 1800);
}

function calculateResult() {
  let topAnimal = null;
  let topScore = -1;
  let lastTieBreaker = null;

  // 마지막 질문에서 점수 받은 동물 추적 (동점 처리용)
  const lastQ = QUESTIONS[QUESTIONS.length - 1];
  // currentIndex가 이미 QUESTIONS.length이므로 직접 scores 사용
  Object.keys(scores).forEach(animal => {
    if (scores[animal] > topScore) {
      topScore = scores[animal];
      topAnimal = animal;
    }
  });

  return ANIMALS[topAnimal];
}
```

- [ ] **Step 2: showResult 추가**

```js
function showResult() {
  const animal = calculateResult();
  document.getElementById('result-emoji').textContent = animal.emoji;
  document.getElementById('result-name').textContent = animal.name;
  document.getElementById('result-slogan').textContent = animal.slogan;
  document.getElementById('result-desc').textContent = animal.desc;

  const tagsEl = document.getElementById('result-tags');
  tagsEl.innerHTML = '';
  animal.tags.forEach(tag => {
    const span = document.createElement('span');
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  document.getElementById('result-match').innerHTML = `잘 맞는 동물: <strong>${animal.match}</strong>`;
  document.getElementById('result-screen').style.background = animal.bg;

  showScreen('result-screen');
}
```

- [ ] **Step 3: 다시 하기 버튼 연결**

```js
document.getElementById('retry-btn').addEventListener('click', () => {
  showScreen('start-screen');
});
```

- [ ] **Step 4: 브라우저에서 전체 흐름 확인**

```bash
open index.html
```

Expected:
- 10개 질문 모두 답하면 "캐릭터 뽑는 중..." 로딩 화면 1.8초 노출
- 결과 화면에 이모지, 이름, 슬로건, 설명, 태그, 잘 맞는 동물 표시
- "다시 하기" 클릭 → 시작 화면으로 복귀
- 다시 해보면 다른 선택에 따라 다른 결과 나옴

- [ ] **Step 5: Commit**

```bash
git add script.js
git commit -m "feat: add loading screen and result calculation"
```

---

## Task 6: Canvas 공유 카드 생성

**Files:**
- Modify: `script.js` (showResult 아래에 추가)

- [ ] **Step 1: generateShareCard 함수 추가**

```js
function generateShareCard(animal) {
  const canvas = document.getElementById('share-canvas');
  const ctx = canvas.getContext('2d');
  const W = 600, H = 800;

  // 배경
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, animal.bg);
  grad.addColorStop(1, '#ffffff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 흰 카드 영역
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  roundRect(ctx, 40, 60, W - 80, H - 120, 40);
  ctx.fill();

  // 상단 타이틀
  ctx.fillStyle = '#cccccc';
  ctx.font = '700 26px "Noto Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎰 동물 캐릭터 자판기', W / 2, 140);

  // 동물 이모지
  ctx.font = '160px serif';
  ctx.fillText(animal.emoji, W / 2, 330);

  // 동물 이름
  ctx.fillStyle = '#333333';
  ctx.font = '900 56px "Noto Sans KR", sans-serif';
  ctx.fillText(animal.name, W / 2, 420);

  // 슬로건
  ctx.fillStyle = '#FF8FAB';
  ctx.font = '700 26px "Noto Sans KR", sans-serif';
  ctx.fillText(animal.slogan, W / 2, 470);

  // 태그 (3개)
  const tags = animal.tags.slice(0, 3);
  const tagY = 540;
  const tagWidths = tags.map(t => ctx.measureText(t).width + 32);
  const totalTagW = tagWidths.reduce((a, b) => a + b, 0) + (tags.length - 1) * 12;
  let tagX = (W - totalTagW) / 2;
  tags.forEach((tag, i) => {
    const tw = tagWidths[i];
    ctx.fillStyle = '#FFF0F8';
    roundRect(ctx, tagX, tagY - 28, tw, 44, 22);
    ctx.fill();
    ctx.fillStyle = '#FF8FAB';
    ctx.font = '700 22px "Noto Sans KR", sans-serif';
    ctx.fillText(tag, tagX + tw / 2, tagY + 6);
    tagX += tw + 12;
  });

  // 한 줄 문구
  ctx.fillStyle = '#aaaaaa';
  ctx.font = '500 22px "Noto Sans KR", sans-serif';
  ctx.fillText(`나는 ${animal.emoji} ${animal.name} 타입!`, W / 2, 640);

  // 워터마크
  ctx.fillStyle = '#dddddd';
  ctx.font = '400 18px "Noto Sans KR", sans-serif';
  ctx.fillText('동물 캐릭터 자판기', W / 2, H - 60);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
```

- [ ] **Step 2: 공유 버튼 이벤트 연결**

```js
document.getElementById('share-btn').addEventListener('click', () => {
  const animal = calculateResult();
  generateShareCard(animal);

  const canvas = document.getElementById('share-canvas');
  const link = document.createElement('a');
  link.download = `${animal.name}_캐릭터카드.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
});
```

- [ ] **Step 3: Canvas 미지원 브라우저 처리 (index.html script 태그 앞에 추가)**

`index.html` 의 `<script src="script.js"></script>` 바로 위에 아래 코드 추가:

```html
<script>
  if (!document.createElement('canvas').getContext) {
    document.getElementById('share-btn').style.display = 'none';
  }
</script>
```

- [ ] **Step 4: 브라우저에서 공유 기능 확인**

```bash
open index.html
```

Expected:
- 결과 화면에서 "📷 결과 공유하기" 클릭 → PNG 파일 자동 다운로드
- 다운로드된 이미지에 동물 이모지, 이름, 슬로건, 태그 3개, 한 줄 문구 포함
- 파일명: `여우_캐릭터카드.png` 형태

- [ ] **Step 5: Commit**

```bash
git add index.html script.js
git commit -m "feat: add Canvas share card generation and PNG download"
```

---

## Task 7: 모바일 반응형 & 최종 polish

**Files:**
- Modify: `style.css` (파일 맨 끝에 추가)
- Modify: `index.html` (결과 카드 배경색 JS 적용을 위한 인라인 스타일 제거 확인)

- [ ] **Step 1: 모바일 미디어 쿼리 추가**

`style.css` 맨 끝에 추가:

```css
@media (max-width: 480px) {
  .card { padding: 28px 20px; border-radius: 20px; }
  h1 { font-size: 24px; }
  .title-emoji { font-size: 56px; }
  .question-text { font-size: 18px; }
  .result-emoji { font-size: 72px; }
  .result-name { font-size: 26px; }
  .btn-primary { padding: 14px 32px; font-size: 16px; }
}
```

- [ ] **Step 2: 결과 카드 배경 동적 적용 확인**

`showResult()` 에서 `document.getElementById('result-screen').style.background = animal.bg;` 가 이미 있는지 확인. 없으면 추가:

```js
// showResult() 내부 showScreen('result-screen') 호출 직전
document.getElementById('result-screen').style.background = animal.bg;
```

- [ ] **Step 3: 모바일 브라우저에서 확인**

크롬 DevTools → 모바일 뷰(iPhone 12 Pro, 390px)로 전체 흐름 확인.

Expected:
- 모든 텍스트가 잘리지 않음
- 버튼이 손가락으로 탭 가능한 크기
- 선택지 카드가 세로로 잘 배치됨

- [ ] **Step 4: 최종 커밋**

```bash
git add index.html style.css script.js
git commit -m "feat: add mobile responsive styles and final polish"
```

---

## Self-Review Checklist

- [x] 시작 화면 → 질문 10개 → 로딩 → 결과 전체 흐름 모든 Task에 커버됨
- [x] 9종 동물 데이터 (이모지, 이름, 슬로건, 설명, 태그, 잘 맞는 동물, 배경색) 모두 Task 2에 정의됨
- [x] Canvas share card Task 6에 완전히 구현됨
- [x] `roundRect` 헬퍼 함수 Task 6에 정의 후 사용됨
- [x] `calculateResult()` Task 5에 정의 — Task 6 share-btn에서 재사용 (중복 없음)
- [x] Canvas 미지원 처리 Task 6에 포함
- [x] 모바일 반응형 Task 7에 포함
- [x] 모든 Task에 완전한 코드 제공됨, TBD 없음
