"use strict";

const info = document.getElementById("info");
let siteData = {};

// Универсальный генератор карточек: принимает заголовок и текст.
function renderCard(title, text, extraClass = "") {
  const card = document.createElement("article");
  card.className = `card ${extraClass}`.trim();
  if (title) {
    const heading = document.createElement("h3");
    heading.textContent = title;
    card.appendChild(heading);
  }
  if (text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    card.appendChild(paragraph);
  }
  return card;
}

// Универсальный генератор разделов: создаёт заголовок, текст, список и карточки.
function renderSection(section) {
  const wrapper = document.createElement("section");
  if (section.title) {
    const heading = document.createElement("h2");
    heading.textContent = section.title;
    wrapper.appendChild(heading);
  }
  if (section.text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = section.text;
    wrapper.appendChild(paragraph);
  }
  if (section.items) {
    const list = document.createElement("ul");
    section.items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      list.appendChild(listItem);
    });
    wrapper.appendChild(list);
  }
  if (section.cards) {
    section.cards.forEach((card) => {
      wrapper.appendChild(renderCard(card.title, card.text));
    });
  }
  return wrapper;
}

function renderMap(mapId) {
  const map = siteData.maps[mapId];
  if (!map) return;
  info.replaceChildren();

  const title = document.createElement("div");
  title.className = "mapname";
  title.textContent = `🗺️ ${map.name}`;
  info.appendChild(title);

  const image = document.createElement("img");
  image.className = "mapimg";
  image.src = map.img;
  image.alt = `Карта ${map.name}`;
  image.onerror = () => image.remove();
  info.appendChild(image);
  info.appendChild(renderCard(map.title, map.text));
}

function renderGuide() {
  info.replaceChildren();
  siteData.guide.forEach((section) => info.appendChild(renderSection(section)));
}

async function renderNews() {
  info.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = "📢 НОВОСТИ И КОНТАКТЫ";
  info.appendChild(heading);
  // Контактные данные загружаются из SQLite через локальный API.
  const response = await fetch("/api/contacts");
  const contacts = await response.json();
  contacts.forEach((item) => {
    const card = renderCard(item.title, "");
    const link = document.createElement("a");
    link.className = "contact";
    link.href = item.href;
    link.textContent = item.linkText;
    if (item.href.startsWith("https:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    card.appendChild(link);
    info.appendChild(card);
  });
}

function renderOptimization() {
  info.replaceChildren();
  siteData.optimization.forEach((item) => {
    if (item.type === "card") {
      const card = renderCard(item.title, item.text);
      const link = document.createElement("a");
      link.className = "contact";
      link.href = item.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.linkText;
      card.appendChild(link);
      info.appendChild(card);
    } else {
      info.appendChild(renderSection(item));
    }
  });
}

async function initSite() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("Не удалось загрузить data.json");
    siteData = await response.json();
  } catch (error) {
    info.textContent = "Ошибка загрузки данных. Запустите сайт через приложение или локальный сервер.";
    console.error(error);
    return;
  }

  document.querySelectorAll("button[data-map]").forEach((button) => {
    button.addEventListener("click", () => renderMap(button.dataset.map));
  });
  document.querySelector('[data-page="guide"]').addEventListener("click", renderGuide);
  document.querySelector('[data-page="news"]').addEventListener("click", renderNews);
  document.querySelector('[data-page="optimization"]').addEventListener("click", renderOptimization);
}

initSite();
