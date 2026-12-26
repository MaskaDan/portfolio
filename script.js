/**
 * УДОБНОЕ ДОБАВЛЕНИЕ РАБОТ:
 * Просто добавь новый объект в массив `des` (дизайн) или `dev` (разработка):
 * {
 *   name: "Название работы",
 *   date: "2026-12",
 *   image: "assets/works/my-work.jpg", // путь к квадратному изображению
 *   tags: ["Постер", "Брендинг"]       // теги для фильтра (в карточке не выводятся)
 * }
 */
const WORKS_DATA = {
  des: [
    { name: "WORK 1", date: "12.2026", image: "", tags: ["Постер", "Типографика"] },
    { name: "WORK 2", date: "11.2026", image: "", tags: ["Логотип", "Вектор"] },
    { name: "WORK 3", date: "10.2026", image: "", tags: ["Постер", "Цвет"] },
    { name: "WORK 4", date: "09.2026", image: "", tags: ["Брендинг", "Вектор"] },
    { name: "WORK 5", date: "08.2026", image: "", tags: ["Типографика"] },
    { name: "WORK 6", date: "07.2026", image: "", tags: ["Логотип", "Брендинг"] },
    { name: "WORK 7", date: "06.2026", image: "", tags: ["Постер"] },
    { name: "WORK 8", date: "05.2026", image: "", tags: ["Вектор", "Цвет"] }
  ],
  dev: [
    { name: "WORK 1", date: "12.2026", image: "", tags: ["Godot", "2D"] },
    { name: "WORK 2", date: "12.2026", image: "", tags: ["Godot", "3D"] },
    { name: "WORK 3", date: "11.2026", image: "", tags: ["GDScript", "Инструменты"] },
    { name: "WORK 4", date: "11.2026", image: "", tags: ["Aseprite", "2D"] },
    { name: "WORK 5", date: "10.2026", image: "", tags: ["Web", "HTML/CSS"] },
    { name: "WORK 6", date: "09.2026", image: "", tags: ["Godot", "Физика"] },
    { name: "WORK 7", date: "08.2026", image: "", tags: ["Android", "2D"] },
    { name: "WORK 8", date: "07.2026", image: "", tags: ["Web", "GDScript"] }
  ]
};

const PROFILE_TEXT = {
  des: "MaskaDan — графический дизайнер. Занимаюсь плакатами, типографикой, векторной графикой и визуальными концепциями.",
  dev: "MaskaDan — инди-разработчик игр. Создаю 2D и 3D проекты на Godot Engine, пишу код на GDScript и рисую пиксель-арт в Aseprite."
};

const SECTION_TITLES = {
  des: "WORKS [DESIGNER]",
  dev: "WORKS [DEVELOPER]"
};

// Состояние приложения
let currentMode = "des"; // 'des' (светлая) или 'dev' (тёмная)
let selectedTags = new Set();

// Элементы DOM
const body = document.body;
const modeToggle = document.getElementById("modeToggle");
const sectionTitle = document.getElementById("sectionTitle");
const bioText = document.getElementById("bioText");
const worksGrid = document.getElementById("worksGrid");
const emptyState = document.getElementById("emptyState");

const filterToggleBtn = document.getElementById("filterToggleBtn");
const filterPanel = document.getElementById("filterPanel");
const filterTagsList = document.getElementById("filterTagsList");
const filterCount = document.getElementById("filterCount");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");

// Получение всех уникальных тегов для текущего режима
function getUniqueTags(mode) {
  const tags = new Set();
  WORKS_DATA[mode].forEach((work) => {
    work.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort((a, b) => a.localeCompare(b, "ru"));
}

// Отрисовка кнопок тегов в фильтре
function renderFilterTags() {
  const tags = getUniqueTags(currentMode);
  filterTagsList.innerHTML = "";

  tags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tag-chip" + (selectedTags.has(tag) ? " is-active" : "");
    btn.textContent = tag;
    btn.addEventListener("click", () => {
      if (selectedTags.has(tag)) {
        selectedTags.delete(tag);
      } else {
        selectedTags.add(tag);
      }
      updateFilterBadge();
      renderFilterTags();
      renderWorks(false);
    });
    filterTagsList.appendChild(btn);
  });
}

function updateFilterBadge() {
  const count = selectedTags.size;
  filterCount.textContent = count > 0 ? String(count) : "";
  filterCount.hidden = count === 0;
}

// Отрисовка карточек работ
function renderWorks(animate = true) {
  const allWorks = WORKS_DATA[currentMode];
  const filteredWorks =
    selectedTags.size === 0
      ? allWorks
      : allWorks.filter((work) =>
          Array.from(selectedTags).some((tag) => work.tags.includes(tag))
        );

  const updateDOM = () => {
    worksGrid.innerHTML = "";

    filteredWorks.forEach((work) => {
      const card = document.createElement("article");
      card.className = "work-card";

      const thumb = document.createElement("div");
      thumb.className = "work-thumb";
      thumb.setAttribute("data-fallback", work.name);

      if (work.image) {
        const img = document.createElement("img");
        img.src = work.image;
        img.alt = work.name;
        img.loading = "lazy";
        img.onerror = () => {
          img.remove();
          thumb.classList.add("is-empty");
        };
        thumb.appendChild(img);
      } else {
        thumb.classList.add("is-empty");
      }

      const meta = document.createElement("div");
      meta.className = "work-meta";

      const name = document.createElement("h2");
      name.className = "work-name";
      name.textContent = work.name;

      const date = document.createElement("span");
      date.className = "work-date";
      date.textContent = work.date;

      meta.append(name, date);
      card.append(thumb, meta);
      worksGrid.appendChild(card);
    });

    emptyState.hidden = filteredWorks.length > 0;
  };

  if (animate) {
    worksGrid.classList.add("is-switching");
    setTimeout(() => {
      updateDOM();
      worksGrid.classList.remove("is-switching");
    }, 220);
  } else {
    updateDOM();
  }
}

// Переключение режима DES / DEV
function setMode(mode) {
  if (currentMode === mode) return;
  currentMode = mode;
  selectedTags.clear();
  updateFilterBadge();

  body.setAttribute("data-mode", mode);
  modeToggle.setAttribute("aria-checked", mode === "des" ? "true" : "false");
  sectionTitle.textContent = SECTION_TITLES[mode];
  bioText.textContent = PROFILE_TEXT[mode];

  renderFilterTags();
  renderWorks(true);
}

modeToggle.addEventListener("click", () => {
  setMode(currentMode === "des" ? "dev" : "des");
});

// Управление панелью фильтра
filterToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = filterToggleBtn.getAttribute("aria-expanded") === "true";
  filterToggleBtn.setAttribute("aria-expanded", String(!isOpen));
  filterPanel.hidden = isOpen;
});

clearFiltersBtn.addEventListener("click", () => {
  selectedTags.clear();
  updateFilterBadge();
  renderFilterTags();
  renderWorks(false);
});

document.addEventListener("click", (e) => {
  if (!filterPanel.hidden && !filterPanel.contains(e.target) && !filterToggleBtn.contains(e.target)) {
    filterPanel.hidden = true;
    filterToggleBtn.setAttribute("aria-expanded", "false");
  }
});

// Инициализация
sectionTitle.textContent = SECTION_TITLES[currentMode];
bioText.textContent = PROFILE_TEXT[currentMode];
renderFilterTags();
renderWorks(false);