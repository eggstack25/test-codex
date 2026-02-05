const state = {
  pizzas: 0,
  perClick: 1,
  perSecond: 0,
  log: [],
  upgrades: [
    {
      id: "extra-cheese",
      name: "Extra Cheese",
      description: "+1 pizza per click.",
      cost: 15,
      type: "click",
      value: 1,
      owned: 0,
    },
    {
      id: "pepperoni-fan-club",
      name: "Pepperoni Fan Club",
      description: "+5 pizzas per click.",
      cost: 80,
      type: "click",
      value: 5,
      owned: 0,
    },
    {
      id: "pizza-oven",
      name: "Pizza Oven",
      description: "+1 pizza per second.",
      cost: 50,
      type: "auto",
      value: 1,
      owned: 0,
    },
    {
      id: "delivery-scooter",
      name: "Delivery Scooter",
      description: "+4 pizzas per second.",
      cost: 180,
      type: "auto",
      value: 4,
      owned: 0,
    },
  ],
};

const pizzaCountEl = document.getElementById("pizza-count");
const perClickEl = document.getElementById("per-click");
const perSecondEl = document.getElementById("per-second");
const pizzaButton = document.getElementById("pizza-button");
const upgradeListEl = document.getElementById("upgrade-list");
const logListEl = document.getElementById("log-list");

const formatNumber = (value) => Math.floor(value).toLocaleString("en-US");

const updateStats = () => {
  pizzaCountEl.textContent = formatNumber(state.pizzas);
  perClickEl.textContent = formatNumber(state.perClick);
  perSecondEl.textContent = formatNumber(state.perSecond);
};

const addLog = (message) => {
  state.log.unshift({ message, time: new Date() });
  if (state.log.length > 5) {
    state.log.pop();
  }
  renderLog();
};

const renderLog = () => {
  logListEl.innerHTML = "";
  state.log.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry.message;
    logListEl.appendChild(li);
  });
};

const renderUpgrades = () => {
  upgradeListEl.innerHTML = "";
  state.upgrades.forEach((upgrade) => {
    const wrapper = document.createElement("div");
    wrapper.className = "upgrade";

    const info = document.createElement("div");
    info.className = "upgrade-info";

    const name = document.createElement("div");
    name.className = "upgrade-name";
    name.textContent = `${upgrade.name} (x${upgrade.owned})`;

    const desc = document.createElement("div");
    desc.className = "upgrade-desc";
    desc.textContent = `${upgrade.description} Cost: ${upgrade.cost} pizzas.`;

    info.appendChild(name);
    info.appendChild(desc);

    const button = document.createElement("button");
    button.textContent = "Buy";
    button.disabled = state.pizzas < upgrade.cost;
    button.addEventListener("click", () => purchaseUpgrade(upgrade.id));

    wrapper.appendChild(info);
    wrapper.appendChild(button);
    upgradeListEl.appendChild(wrapper);
  });
};

const purchaseUpgrade = (id) => {
  const upgrade = state.upgrades.find((item) => item.id === id);
  if (!upgrade || state.pizzas < upgrade.cost) {
    return;
  }

  state.pizzas -= upgrade.cost;
  upgrade.owned += 1;
  upgrade.cost = Math.round(upgrade.cost * 1.4 + upgrade.value * 2);

  if (upgrade.type === "click") {
    state.perClick += upgrade.value;
  } else {
    state.perSecond += upgrade.value;
  }

  addLog(`Bought ${upgrade.name}. The kitchen is buzzing!`);
  updateStats();
  renderUpgrades();
};

pizzaButton.addEventListener("click", () => {
  state.pizzas += state.perClick;
  updateStats();
  renderUpgrades();
});

setInterval(() => {
  if (state.perSecond <= 0) {
    return;
  }
  state.pizzas += state.perSecond;
  updateStats();
  renderUpgrades();
}, 1000);

addLog("Welcome! Click the pizza to start baking.");
updateStats();
renderUpgrades();
