const TIMES = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const CIRCUMFERENCE = 2 * Math.PI * 115; // r=115

let state = {
  mode: 'pomodoro',
  timeLeft: TIMES.pomodoro,
  totalTime: TIMES.pomodoro,
  isRunning: false,
  count: 0,
  intervalId: null,
};

// DOM 引用
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const ring = document.getElementById('progressRing');
const countEl = document.getElementById('pomodoroCount');
const modeBtns = document.querySelectorAll('.mode-btn');

// 更新进度环
function updateRing() {
  const offset = CIRCUMFERENCE * (1 - state.timeLeft / state.totalTime);
  ring.style.strokeDashoffset = offset;
}

// 更新时间显示
function updateDisplay() {
  const m = Math.floor(state.timeLeft / 60);
  const s = state.timeLeft % 60;
  minutesEl.textContent = String(m).padStart(2, '0');
  secondsEl.textContent = String(s).padStart(2, '0');
  updateRing();
}

// 更新统计
function updateStats() {
  countEl.textContent = `第 ${state.count} 个番茄`;
}

// 切换模式
function switchMode(mode) {
  if (state.isRunning) stopTimer();

  state.mode = mode;
  state.timeLeft = TIMES[mode];
  state.totalTime = TIMES[mode];
  state.isRunning = false;

  modeBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  startBtn.textContent = '开始';
  startBtn.classList.remove('running');
  updateDisplay();
}

// 计时结束
function onTimerEnd() {
  stopTimer();

  // 播放系统通知
  const modeName = { pomodoro: '专注', shortBreak: '短休', longBreak: '长休' };
  new Notification('番茄钟', {
    body: `${modeName[state.mode]}时间到！`,
  });

  if (state.mode === 'pomodoro') {
    state.count++;
    updateStats();
    if (state.count % 4 === 0) {
      switchMode('longBreak');
    } else {
      switchMode('shortBreak');
    }
  } else {
    switchMode('pomodoro');
  }
}

// 开始计时
function startTimer() {
  if (state.timeLeft <= 0) return;

  state.isRunning = true;
  startBtn.textContent = '暂停';
  startBtn.classList.add('running');

  state.intervalId = setInterval(() => {
    state.timeLeft--;
    updateDisplay();

    if (state.timeLeft <= 0) {
      onTimerEnd();
    }
  }, 1000);
}

// 暂停计时
function pauseTimer() {
  state.isRunning = false;
  startBtn.textContent = '继续';
  startBtn.classList.remove('running');
  clearInterval(state.intervalId);
  state.intervalId = null;
}

// 停止计时
function stopTimer() {
  state.isRunning = false;
  startBtn.textContent = '开始';
  startBtn.classList.remove('running');
  clearInterval(state.intervalId);
  state.intervalId = null;
}

// 重置
function resetTimer() {
  stopTimer();
  state.timeLeft = TIMES[state.mode];
  state.totalTime = TIMES[state.mode];
  updateDisplay();
}

// 事件绑定
startBtn.addEventListener('click', () => {
  if (state.timeLeft <= 0) {
    // 计时结束后的状态，点击回到当前模式初始
    state.timeLeft = TIMES[state.mode];
    state.totalTime = TIMES[state.mode];
    updateDisplay();
    startTimer();
    return;
  }
  state.isRunning ? pauseTimer() : startTimer();
});

resetBtn.addEventListener('click', resetTimer);

modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

// 窗口关闭
document.getElementById('closeBtn').addEventListener('click', () => {
  window.close();
});

// 初始化
updateDisplay();
updateStats();
