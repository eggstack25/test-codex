const STORAGE_KEY = "simple-clicker-save-v1";

const state = {
  score: 0,
  clickPower: 1,
  autoRate: 0,
  clickUpgradeCost: 10,
  autoUpgradeCost: 25,
};

const scoreEl = document.getElementById("score");
const perClickEl = document.getElementById("per-click");
const autoRateEl = document.getElementById("auto-rate");
const clickCostEl = document.getElementById("click-cost");
const autoCostEl = document.getElementById("auto-cost");
const clickBtn = document.getElementById("click-btn");
const clickUpgradeBtn = document.getElementById("buy-click-upgrade");
const autoUpgradeBtn = document.getElementById("buy-auto-upgrade");
const resetBtn = document.getElementById("reset-btn");

function loadGame() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return;
  }

  try {
    const data = JSON.parse(raw);
    Object.assign(state, data);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveGame() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  scoreEl.textContent = Math.floor(state.score);
  perClickEl.textContent = state.clickPower;
  autoRateEl.textContent = state.autoRate;
  clickCostEl.textContent = state.clickUpgradeCost;
  autoCostEl.textContent = state.autoUpgradeCost;

  clickUpgradeBtn.disabled = state.score < state.clickUpgradeCost;
  autoUpgradeBtn.disabled = state.score < state.autoUpgradeCost;
}

function addPoints(amount) {
  state.score += amount;
  render();
  saveGame();
}

clickBtn.addEventListener("click", () => {
  addPoints(state.clickPower);
});

clickUpgradeBtn.addEventListener("click", () => {
  if (state.score < state.clickUpgradeCost) {
    return;
  }

  state.score -= state.clickUpgradeCost;
  state.clickPower += 1;
  state.clickUpgradeCost = Math.ceil(state.clickUpgradeCost * 1.6);
  render();
  saveGame();
});

autoUpgradeBtn.addEventListener("click", () => {
  if (state.score < state.autoUpgradeCost) {
    return;
  }

  state.score -= state.autoUpgradeCost;
  state.autoRate += 1;
  state.autoUpgradeCost = Math.ceil(state.autoUpgradeCost * 1.7);
  render();
  saveGame();
});

resetBtn.addEventListener("click", () => {
  if (!confirm("Reset all progress?")) {
    return;
  }

  Object.assign(state, {
    score: 0,
    clickPower: 1,
    autoRate: 0,
    clickUpgradeCost: 10,
    autoUpgradeCost: 25,
  });
  render();
  saveGame();
});

setInterval(() => {
  if (state.autoRate > 0) {
    addPoints(state.autoRate);
  }
}, 1000);

loadGame();
render();
