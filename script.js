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
      { label: '집에서 혼자 쉰다',    scores: { cat: 2, koala: 2 } },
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
      { label: '따뜻하게 맞아준다',   scores: { bear: 2, koala: 2 } },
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

// --- 상태 ---
let currentIndex = 0;
let scores = {};
let currentAnimal = null;

function resetScores() {
  scores = {};
  Object.keys(ANIMALS).forEach(k => { scores[k] = 0; });
}

// --- 화면 전환 ---
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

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

function handleAnswer(optionScores) {
  document.querySelectorAll('.option-btn').forEach(b => { b.disabled = true; });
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

function showLoading() {
  showScreen('loading-screen');
  setTimeout(showResult, 1800);
}

function calculateResult() {
  const keys = Object.keys(scores);
  if (keys.length === 0) return null;
  let topScore = Math.max(...keys.map(k => scores[k]));
  const tied = keys.filter(k => scores[k] === topScore);
  const winner = tied[Math.floor(Math.random() * tied.length)];
  return ANIMALS[winner];
}

function showResult() {
  currentAnimal = calculateResult();
  const animal = currentAnimal;
  if (!animal) return;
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

  showScreen('result-screen');
  requestAnimationFrame(() => {
    document.getElementById('result-screen').style.background = animal.bg;
  });
}

document.getElementById('retry-btn').addEventListener('click', () => {
  document.getElementById('result-screen').style.background = '';
  showScreen('start-screen');
});

function startQuiz() {
  resetScores();
  currentIndex = 0;
  showScreen('question-screen');
  showQuestion(0);
}

document.getElementById('start-btn').addEventListener('click', startQuiz);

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
  ctx.font = '700 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎰 동물 캐릭터 자판기', W / 2, 140);

  // 동물 이모지
  ctx.font = '160px serif';
  ctx.fillText(animal.emoji, W / 2, 330);

  // 동물 이름
  ctx.fillStyle = '#333333';
  ctx.font = '900 56px sans-serif';
  ctx.fillText(animal.name, W / 2, 420);

  // 슬로건
  ctx.fillStyle = '#FF8FAB';
  ctx.font = '700 26px sans-serif';
  ctx.fillText(animal.slogan, W / 2, 470);

  // 태그 (3개)
  const tags = animal.tags.slice(0, 3);
  ctx.font = '700 22px sans-serif';
  const tagWidths = tags.map(t => ctx.measureText(t).width + 32);
  const totalTagW = tagWidths.reduce((a, b) => a + b, 0) + (tags.length - 1) * 12;
  let tagX = (W - totalTagW) / 2;
  const tagY = 540;
  tags.forEach((tag, i) => {
    const tw = tagWidths[i];
    ctx.fillStyle = '#FFF0F8';
    roundRect(ctx, tagX, tagY - 28, tw, 44, 22);
    ctx.fill();
    ctx.fillStyle = '#FF8FAB';
    ctx.fillText(tag, tagX + tw / 2, tagY + 6);
    tagX += tw + 12;
  });

  // 한 줄 문구
  ctx.fillStyle = '#aaaaaa';
  ctx.font = '500 22px sans-serif';
  ctx.fillText(`나는 ${animal.emoji} ${animal.name} 타입!`, W / 2, 640);

  // 워터마크
  ctx.fillStyle = '#dddddd';
  ctx.font = '400 18px sans-serif';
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

const shareBtn = document.getElementById('share-btn');
shareBtn.addEventListener('click', () => {
  if (!currentAnimal || shareBtn.disabled) return;
  shareBtn.disabled = true;
  generateShareCard(currentAnimal);
  const link = document.createElement('a');
  link.download = `${currentAnimal.name}_캐릭터카드.png`;
  link.href = document.getElementById('share-canvas').toDataURL('image/png');
  link.click();
  shareBtn.disabled = false;
});
