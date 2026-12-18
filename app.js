const weapons = [
  {
    name: "Glock 17",
    type: "Pistole",
    rarity: "Gewöhnlich",
    rarityKey: "common",
    chance: 60,
    bg: "#c6c8c2",
    main: "#2d3433",
    accent: "#7e8985"
  },
  {
    name: "Beretta 92",
    type: "Pistole",
    rarity: "Gewöhnlich",
    rarityKey: "common",
    chance: 60,
    bg: "#bfc5bd",
    main: "#343a38",
    accent: "#747d75"
  },
  {
    name: "MP5",
    type: "Maschinenpistole",
    rarity: "Selten",
    rarityKey: "rare",
    chance: 25,
    bg: "#bdd1dd",
    main: "#4d5961",
    accent: "#69a8df"
  },
  {
    name: "FN P90",
    type: "Maschinenpistole",
    rarity: "Selten",
    rarityKey: "rare",
    chance: 25,
    bg: "#b9d1c9",
    main: "#3f514d",
    accent: "#66a8a1"
  },
  {
    name: "AK-47",
    type: "Sturmgewehr",
    rarity: "Episch",
    rarityKey: "epic",
    chance: 12,
    bg: "#cfc1d8",
    main: "#554861",
    accent: "#ad79dc"
  },
  {
    name: "M4A1",
    type: "Sturmgewehr",
    rarity: "Episch",
    rarityKey: "epic",
    chance: 12,
    bg: "#c7bdd8",
    main: "#4a4259",
    accent: "#9472ba"
  },
  {
    name: "Barrett M82",
    type: "Scharfschuetzengewehr",
    rarity: "Legendär",
    rarityKey: "legendary",
    chance: 3,
    bg: "#dfc89e",
    main: "#504737",
    accent: "#eea43a"
  }
];

const rarityColors = {
  common: "#94a0a5",
  rare: "#69a8df",
  epic: "#ad79dc",
  legendary: "#eea43a"
};

let credits = 1240;
let inventory = JSON.parse(localStorage.getItem("arsenalInventory") || "[]");

const hero = document.getElementById("openView");
const revealView = document.getElementById("revealView");
const pack = document.getElementById("pack");
const openButton = document.getElementById("openButton");
const keepButton = document.getElementById("keepButton");
const backButton = document.getElementById("backButton");
const revealCard = document.getElementById("revealCard");
const creditsEl = document.getElementById("credits");
const collectionCount = document.getElementById("collectionCount");

function updateHeader() {
  creditsEl.textContent = credits.toLocaleString("de-DE");
  collectionCount.textContent = inventory.length;
}

function weaponSvg(weapon) {
  const pistol = weapon.type.includes("MITTEL") || weapon.type.includes("MASCHINEN");
  if (pistol) {
    return `
      <svg viewBox="0 0 260 230" aria-hidden="true">
        <path d="M45 68 68 51h116l28 23-10 38H117l-10 58H75l5-74H45Z" fill="${weapon.main}"/>
        <path d="m68 51 116 0 28 23-20 9H87Z" fill="${weapon.accent}"/>
        <path d="m87 83 105 0-9 29H98Z" fill="#202628"/>
        <path d="m113 112 10 58H75l5-74Z" fill="#626e69"/>
        <path d="M45 68h42v17H45Z" fill="#262d2d"/>
        <path d="M205 76h28l10 8-10 8h-28Z" fill="#252b2b"/>
        <path d="m124 89 44 0-5 13h-44Z" fill="${weapon.accent}" opacity=".9"/>
      </svg>`;
  }

  const sword = weapon.type.includes("SCHWERT");
  if (sword) {
    return `
      <svg viewBox="0 0 260 230" aria-hidden="true">
        <path d="m64 177 22-29 111-125 22 20-107 129Z" fill="${weapon.main}" stroke="#252a2a" stroke-width="5"/>
        <path d="m104 132 95-109 20 20-107 129Z" fill="${weapon.accent}" opacity=".95"/>
        <path d="m64 177 22-29 17 15-21 32Z" fill="#202626"/>
        <path d="M49 166 99 174l-8 14-58-12Z" fill="#3c4442"/>
        <path d="m42 174-23 20 18 20 30-28Z" fill="${weapon.accent}"/>
      </svg>`;
  }

  if (weapon.type.includes("NAHM")) {
    return `
      <svg viewBox="0 0 260 230" aria-hidden="true">
        <path d="m89 170 19-15 88-103 25 20-99 101Z" fill="${weapon.main}" stroke="#252a2a" stroke-width="5"/>
        <path d="m196 52 25 20-99 101-15-12Z" fill="${weapon.accent}"/>
        <path d="m89 170 16 9-31 30-27-23Z" fill="#454d49"/>
        <path d="m47 186 30 23-21 12-31-28Z" fill="#252b2a"/>
        <path d="m107 155 89-99 10 9-91 98Z" fill="#aeb6b0" opacity=".7"/>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 260 230" aria-hidden="true">
      <path d="M24 111h32l10-31 75-17 60 23 35 13-13 28-70-7-19 38H86l-10-45H24Z" fill="${weapon.main}" stroke="#252a2a" stroke-width="5"/>
      <path d="m66 80 75-17 60 23-45 13-70-2Z" fill="${weapon.accent}"/>
      <path d="m105 65 11-18 37 4 8 15Z" fill="#1f2525"/>
      <path d="M134 118h69l13 8-82 6Z" fill="#242a29"/>
      <path d="M86 158h48l-8 28H91Z" fill="#5d6864"/>
      <path d="M201 99h39v22h-36Z" fill="#272e2d"/>
      <path d="m46 111 20 0 10 32H52Z" fill="#6c756f"/>
      <path d="m61 143-7 43h22l8-43Z" fill="#252b2a"/>
      <path d="m142 85 53 15-19 10-48-11Z" fill="${weapon.accent}" opacity=".9"/>
    </svg>`;
}

function renderCard(weapon, mini = false) {
  return `
    <div class="card-art" style="--card-bg:${weapon.bg}">
      ${weaponSvg(weapon)}
    </div>
    <div class="card-info" style="--rarity:${rarityColors[weapon.rarityKey]}">
      <div class="card-rarity">${weapon.rarity}</div>
      <div class="card-name">${weapon.name}</div>
      <div class="card-type">${weapon.type}</div>
    </div>`;
}

function rollWeapon() {
  const roll = Math.random() * 100;
  let threshold = 0;
  const selectedRarity =
    roll < 3 ? "legendary" :
    roll < 15 ? "epic" :
    roll < 40 ? "rare" : "common";

  const pool = weapons.filter(w => w.rarityKey === selectedRarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

function openPack() {
  if (credits < 300) {
    openButton.querySelector("span").textContent = "NICHT GENÜGEND";
    setTimeout(() => openButton.querySelector("span").textContent = "PACK ÖFFNEN", 1500);
    return;
  }

  credits -= 300;
  updateHeader();
  openButton.disabled = true;
  pack.classList.add("opening");

  setTimeout(() => {
    const weapon = rollWeapon();
    inventory.push(weapon.name);
    localStorage.setItem("arsenalInventory", JSON.stringify(inventory));
    updateHeader();

    hero.classList.add("hidden");
    revealView.classList.add("active");
    revealCard.style.setProperty("--rarity", rarityColors[weapon.rarityKey]);
    revealCard.innerHTML = renderCard(weapon);
    revealCard.classList.remove("visible");
    requestAnimationFrame(() => revealCard.classList.add("visible"));
    pack.classList.remove("opening");
    openButton.disabled = false;
  }, 850);
}

function showOpenView() {
  revealView.classList.remove("active");
  hero.classList.remove("hidden");
  document.querySelectorAll(".nav-item").forEach((item, i) => item.classList.toggle("active", i === 0));
  document.querySelector(".collection-view")?.remove();
}

function showCollection() {
  hero.classList.add("hidden");
  revealView.classList.remove("active");
  document.querySelector(".collection-view")?.remove();
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === "collection"));

  const section = document.createElement("section");
  section.className = "collection-view";
  section.innerHTML = "<h2>Meine Sammlung</h2><div class=\"collection-grid\" id=\"collectionGrid\"></div>";
  document.querySelector(".app").insertBefore(section, document.querySelector(".nav"));

  const grid = section.querySelector("#collectionGrid");
  if (!inventory.length) {
    grid.innerHTML = '<div class="empty-state">NOCH KEINE WAFFEN GEFUNDEN<br><small>Öffne dein erstes Pack</small></div>';
  } else {
    const unique = [...new Set(inventory)];
    grid.innerHTML = unique.map(name => {
      const weapon = weapons.find(w => w.name === name);
      return `<div class="mini-card">${renderCard(weapon, true)}</div>`;
    }).join("");
  }
}

openButton.addEventListener("click", openPack);
keepButton.addEventListener("click", showOpenView);
backButton.addEventListener("click", showOpenView);
document.getElementById("homeButton").addEventListener("click", showOpenView);
document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.view === "collection") showCollection();
    else showOpenView();
  });
});

updateHeader();
