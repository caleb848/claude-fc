const pitch = document.getElementById('pitch');
const banner = document.getElementById('banner');
const bannerText = document.getElementById('bannerText');
const bannerSub = document.getElementById('bannerSub');
const goalsEl = document.getElementById('goals');
const missesEl = document.getElementById('misses');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const muteBtn = document.getElementById('muteBtn');
const varIcon = document.getElementById('varIcon');
const matchClock = document.getElementById('matchClock');

let goals = 0;
let misses = 0;
let muted = false;
let stateTimer = null;
let bannerTimer = null;
let ws = null;
let clockStart = null;
let clockInterval = null;

// Match clock
function startClock() {
  clockStart = Date.now();
  clearInterval(clockInterval);
  clockInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - clockStart) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    matchClock.textContent = `${m}:${s}`;
  }, 1000);
}

// Audio
const sounds = {};
const soundFiles = {
  kickoff: 'sounds/kickoff.mp3',
  working: 'sounds/working.mp3',
  dribble: 'sounds/dribble.mp3',
  var: 'sounds/var.mp3',
  miss: 'sounds/miss.mp3',
  assist: 'sounds/assist.mp3',
  'goal-1': 'sounds/goal-1.mp3',
  'goal-2': 'sounds/goal-2.mp3',
  'goal-3': 'sounds/goal-3.mp3',
  'goal-4': 'sounds/goal-4.mp3',
  'goal-5': 'sounds/goal-5.mp3',
};

Object.entries(soundFiles).forEach(([key, path]) => {
  const audio = new Audio(path);
  audio.preload = 'auto';
  sounds[key] = audio;
});

function playSound(name) {
  if (muted) return;
  const audio = sounds[name];
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function playGoalSound() {
  playSound(`goal-${Math.floor(Math.random() * 5) + 1}`);
}

function showBanner(text, sub, cls, duration = 2800) {
  clearTimeout(bannerTimer);
  banner.className = 'banner';
  bannerText.textContent = text;
  bannerSub.textContent = sub || '';
  void banner.offsetWidth;
  banner.classList.add('show');
  if (cls) banner.classList.add(cls);

  bannerTimer = setTimeout(() => {
    banner.classList.remove('show');
    banner.classList.add('hide');
    setTimeout(() => { banner.className = 'banner'; }, 300);
  }, duration);
}

function setStatus(text, dotClass) {
  statusText.textContent = text;
  statusDot.className = 'status-dot ' + (dotClass || '');
}

function setState(state) {
  clearTimeout(stateTimer);
  pitch.setAttribute('data-state', 'idle');
  void pitch.offsetWidth;
  pitch.setAttribute('data-state', state);
}

function resetToIdle(delay = 3500) {
  stateTimer = setTimeout(() => {
    pitch.setAttribute('data-state', 'idle');
    const ball = document.getElementById('ball');
    if (ball) {
      ball.style.transform = '';
      ball.style.opacity = '';
    }
  }, delay);
}

function handleEvent(type, payload) {
  const detail = payload?.tool_name || payload?.message || '';
  const time = matchClock.textContent;

  switch (type) {
    case 'kickoff':
      setState('kickoff');
      showBanner('KICK OFF', 'Session started', 'kickoff-banner', 2200);
      playSound('kickoff');
      goals = 0;
      misses = 0;
      goalsEl.textContent = '0';
      missesEl.textContent = '0';
      startClock();
      setStatus('Match underway', 'active');
      resetToIdle(2800);
      break;

    case 'dribble':
      setState('dribble');
      setStatus(`Dribbling${detail ? ' — ' + detail : ''}`, 'active');
      playSound('dribble');
      resetToIdle(4500);
      break;

    case 'working':
      setState('working');
      setStatus(`On the ball${detail ? ' — ' + detail : ''}`, 'active');
      playSound('working');
      resetToIdle(5000);
      break;

    case 'goal':
      setState('goal');
      goals++;
      goalsEl.textContent = goals;
      goalsEl.style.transform = 'scale(1.5)';
      setTimeout(() => goalsEl.style.transform = '', 400);
      showBanner('GOAL!', `Caleb #10 · ${time}`, 'goal-banner', 3800);
      playGoalSound();
      setStatus(`GOAL! Claude FC ${goals} - ${misses} The Codebase`, 'goal');
      resetToIdle(4500);
      break;

    case 'miss':
      setState('miss');
      misses++;
      missesEl.textContent = misses;
      missesEl.style.transform = 'scale(1.5)';
      setTimeout(() => missesEl.style.transform = '', 400);
      showBanner('OFF TARGET', 'Build error', 'miss-banner', 2200);
      playSound('miss');
      setStatus('Off target — build broken', 'error');
      resetToIdle(3500);
      break;

    case 'var':
      setState('var');
      varIcon.classList.add('show');
      showBanner('VAR CHECK', 'Reviewing notification...', null, 3200);
      playSound('var');
      setStatus('VAR reviewing...', 'active');
      setTimeout(() => varIcon.classList.remove('show'), 3200);
      resetToIdle(4000);
      break;

    case 'assist':
      setState('assist');
      showBanner('ASSIST!', 'Subagent delivery', null, 2200);
      playSound('assist');
      setStatus('Subagent assist complete', 'connected');
      resetToIdle(2800);
      break;
  }
}

// WebSocket
function connect() {
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${proto}//${location.host}`);

  ws.onopen = () => setStatus('Connected — awaiting events', 'connected');

  ws.onmessage = (e) => {
    try {
      const data = JSON.parse(e.data);
      handleEvent(data.type, data.payload);
    } catch {}
  };

  ws.onclose = () => {
    setStatus('Disconnected — reconnecting...', 'error');
    setTimeout(connect, 3000);
  };

  ws.onerror = () => ws.close();
}

connect();

// Test mode: keys 1-7
const keyMap = {
  '1': 'kickoff', '2': 'dribble', '3': 'working',
  '4': 'goal', '5': 'miss', '6': 'var', '7': 'assist'
};

document.addEventListener('keydown', (e) => {
  const type = keyMap[e.key];
  if (type) handleEvent(type);
});

// Mute
muteBtn.addEventListener('click', () => {
  muted = !muted;
  muteBtn.classList.toggle('muted', muted);
  Object.values(sounds).forEach(s => s.pause());
});
