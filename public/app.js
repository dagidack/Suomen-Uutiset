const navListEl = document.getElementById("nav-list");
const regionListHeaderEl = document.getElementById("region-list-header");
const regionListFooterEl = document.getElementById("region-list-footer");
const regionPanelEl = document.getElementById("region-panel");
const regionsMenuBtn = { current: null };
const articlesEl = document.getElementById("articles");
const statusEl = document.getElementById("status");
const clockEl = document.getElementById("clock");
const clockTimeEl = document.getElementById("clock-time");
const clockDateEl = document.getElementById("clock-date");
const pageTitleEl = document.getElementById("page-title");
const logoEtusivuEl = document.getElementById("logo-etusivu");

let activeTab = null;
let tabLabels = {};
let cache = {};

const HOME_TAB = "national";
const HOME_LABEL = "Etusivu";

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("fi-FI", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function formatRelative(iso) {
  if (!iso) return "";
  try {
    const diffSec = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
    const rtf = new Intl.RelativeTimeFormat("fi", { numeric: "auto" });
    if (diffSec < 60) return rtf.format(-diffSec, "second");
    if (diffSec < 3600) return rtf.format(-Math.round(diffSec / 60), "minute");
    if (diffSec < 86400) return rtf.format(-Math.round(diffSec / 3600), "hour");
    return rtf.format(-Math.round(diffSec / 86400), "day");
  } catch {
    return formatDate(iso);
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function updateClock() {
  const now = new Date();
  clockEl.dateTime = now.toISOString();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const datePart = new Intl.DateTimeFormat("fi-FI", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  clockTimeEl.textContent = `${hours}.${minutes}.`;
  clockDateEl.textContent = datePart;
}

function pageHeading(tabId) {
  if (tabId === HOME_TAB) return HOME_LABEL;
  return tabLabels[tabId] || tabId;
}

function setActiveUI(tabId) {
  const heading = pageHeading(tabId);
  pageTitleEl.textContent = heading;
  document.title = `${heading} | Suomen Uutiset`;

  document.querySelectorAll(".bbc-nav__link[data-tab]").forEach((el) => {
    el.classList.toggle("bbc-nav__link--active", el.dataset.tab === tabId);
  });

  const isRegion = tabId !== HOME_TAB;
  document.querySelectorAll(".bbc-region-item, .bbc-footer__region").forEach((el) => {
    el.classList.toggle(
      el.classList.contains("bbc-region-item") ? "bbc-region-item--active" : "bbc-footer__region--active",
      el.dataset.tab === tabId && isRegion
    );
  });
}

function closeRegionPanel() {
  regionPanelEl.hidden = true;
  if (regionsMenuBtn.current) {
    regionsMenuBtn.current.setAttribute("aria-expanded", "false");
  }
}

function toggleRegionPanel(btn) {
  const open = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", open ? "false" : "true");
  regionPanelEl.hidden = open;
}

function regionButtonHtml(t, className) {
  return `<li role="none"><button type="button" class="${className}" data-tab="${t.id}" role="menuitem">${escapeHtml(t.label)}</button></li>`;
}

function renderArticles(articles) {
  if (!articles.length) {
    statusEl.hidden = false;
    statusEl.className = "status status--error";
    statusEl.textContent = "Ei uutisia tällä hetkellä.";
    articlesEl.hidden = true;
    return;
  }

  statusEl.hidden = true;
  articlesEl.hidden = false;

  articlesEl.innerHTML = articles
    .map((a) => {
      const when = a.date ? formatRelative(a.date) : "";
      return `
    <li class="bbc-story">
      <a class="bbc-story__link" href="${escapeHtml(a.link)}" target="_blank" rel="noopener noreferrer">
        <h2 class="bbc-story__headline">${escapeHtml(a.title)}</h2>
        <p class="bbc-story__meta">
          ${when ? `<span>${escapeHtml(when)}</span>` : ""}
          <span>${escapeHtml(a.source)}</span>
        </p>
      </a>
    </li>
  `;
    })
    .join("");
}

async function loadTab(tabId) {
  activeTab = tabId;
  setActiveUI(tabId);
  closeRegionPanel();

  if (cache[tabId]) {
    renderArticles(cache[tabId].articles);
    return;
  }

  statusEl.hidden = false;
  statusEl.className = "status";
  statusEl.textContent = "Ladataan uutisia…";
  articlesEl.hidden = true;

  try {
    const res = await fetch(`/api/feed/${tabId}`);
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
    cache[tabId] = data;
    if (activeTab === tabId) renderArticles(data.articles || []);
  } catch {
    statusEl.hidden = false;
    statusEl.className = "status status--error";
    statusEl.textContent = "Uutisten lataus epäonnistui. Tarkista yhteys ja päivitä sivu.";
    articlesEl.hidden = true;
  }
}

function selectRegion(tabId) {
  loadTab(tabId);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildNav(tabs) {
  const regions = tabs.filter((t) => t.id !== HOME_TAB);
  const headerItems = regions.map((t) => regionButtonHtml(t, "bbc-region-item")).join("");
  const footerItems = regions
    .map((t) => `<li><button type="button" class="bbc-footer__region" data-tab="${t.id}">${escapeHtml(t.label)}</button></li>`)
    .join("");

  navListEl.innerHTML = `<li class="bbc-nav__item">
    <button type="button" class="bbc-nav__link bbc-nav__link--active" data-tab="${HOME_TAB}">${HOME_LABEL}</button>
  </li>
  <li class="bbc-nav__item">
    <button type="button" class="bbc-nav__link bbc-nav__link--menu" id="regions-menu" aria-expanded="false" aria-controls="region-panel">
      Alueet <span class="bbc-nav__chevron" aria-hidden="true">▼</span>
    </button>
  </li>`;

  regionListHeaderEl.innerHTML = headerItems;
  regionListFooterEl.innerHTML = footerItems;
  regionsMenuBtn.current = document.getElementById("regions-menu");
}

async function init() {
  updateClock();
  setInterval(updateClock, 10_000);

  logoEtusivuEl.addEventListener("click", (e) => {
    e.preventDefault();
    selectRegion(HOME_TAB);
  });

  document.addEventListener("click", (e) => {
    const menu = regionsMenuBtn.current;
    if (
      menu &&
      !regionPanelEl.contains(e.target) &&
      e.target !== menu &&
      !menu.contains(e.target)
    ) {
      closeRegionPanel();
    }
  });

  navListEl.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".bbc-nav__link[data-tab]");
    if (tabBtn) selectRegion(tabBtn.dataset.tab);
  });

  regionListHeaderEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".bbc-region-item");
    if (btn) selectRegion(btn.dataset.tab);
  });

  regionListFooterEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".bbc-footer__region");
    if (btn) selectRegion(btn.dataset.tab);
  });

  try {
    const res = await fetch("/api/tabs");
    const tabs = await res.json();

    tabs.forEach((t) => {
      tabLabels[t.id] = t.id === HOME_TAB ? HOME_LABEL : t.label;
    });

    buildNav(tabs);

    regionsMenuBtn.current.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleRegionPanel(regionsMenuBtn.current);
    });

    loadTab(HOME_TAB);
  } catch {
    statusEl.className = "status status--error";
    statusEl.textContent = "Sovellusta ei voitu käynnistää.";
  }
}

init();
