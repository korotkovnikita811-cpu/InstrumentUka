const TOOLS_KEY = "constructionToolRental:tools:v2";
const RENTALS_KEY = "constructionToolRental:rentals:v2";
const NOTIFICATIONS_KEY = "constructionToolRental:notifications:v2";
const ADMIN_PASSWORD = "1992";
const NOTIFICATION_START_HOUR = 8;
const NOTIFICATION_INTERVAL_MS = 2 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const DEFAULT_TOOLS = [
  { id: "gasovaya-pushka", name: "Газовая пушка", price: "4000–5000 тг", total: 3, rented: 0 },
  { id: "betonomeshalka-220", name: "Бетономешалка 220 л", price: "5000 тг", total: 2, rented: 0 },
  { id: "elektrolobzik", name: "Электролобзик", price: "2500 тг", total: 3, rented: 0 },
  { id: "vibroplita", name: "Виброплита", price: "10 000 тг", total: 2, rented: 0 },
  { id: "plitkorez", name: "Плиткорез", price: "3000 тг", total: 2, rented: 0 },
  { id: "bolgarka-akkumulyatornaya", name: "Болгарка аккумуляторная", price: "2500 тг", total: 3, rented: 0 },
  { id: "lazernyi-uroven", name: "Лазерный уровень", price: "3000 тг", total: 3, rented: 0 },
  { id: "stroitelnyi-pylesos-50", name: "Строительный пылесос 50 л", price: "5000 тг", total: 2, rented: 0 },
  { id: "bolgarka-150", name: "Болгарка 150 мм", price: "2000 тг", total: 4, rented: 0 },
  { id: "bolgarka-180", name: "Болгарка 180 мм", price: "2500 тг", total: 3, rented: 0 },
  { id: "bolgarka-230", name: "Болгарка 230 мм", price: "3000 тг", total: 3, rented: 0 },
  { id: "vibroigla", name: "Виброигла / глубинный вибратор", price: "3000 тг", total: 2, rented: 0 },
  { id: "benzogenerator-7", name: "Бензогенератор 7 кВт", price: "7000 тг", total: 2, rented: 0 },
  { id: "shurupovert", name: "Шуруповёрт аккумуляторный", price: "2000 тг", total: 4, rented: 0 },
  { id: "snegouborochnaya-mashina", name: "Снегоуборочная машина", price: "10 000 тг", total: 1, rented: 0 },
  { id: "kompressor-50", name: "Компрессор 50 л", price: "5000 тг", total: 2, rented: 0 },
  { id: "plazmorez", name: "Плазморез", price: "7000 тг", total: 1, rented: 0 },
  { id: "sabelnaya-pila", name: "Сабельная пила", price: "3000 тг", total: 2, rented: 0 },
  { id: "motoblok", name: "Мотоблок", price: "10 000 тг", total: 1, rented: 0 },
  { id: "yamobur", name: "Ямобур / бензобур", price: "4000 тг", total: 2, rented: 0 },
  { id: "trubochist", name: "Трубочист", price: "5000 тг", total: 1, rented: 0 },
  { id: "benzinovyi-trubochist", name: "Бензиновый трубочист", price: "5000 тг", total: 1, rented: 0 },
  { id: "otboinyi-molotok", name: "Отбойный молоток", price: "5000 / 6000 тг", total: 2, rented: 0 },
  { id: "perforator", name: "Перфоратор", price: "2500 тг", total: 4, rented: 0 },
  { id: "gazonokosilka", name: "Газонокосилка", price: "7000 тг", total: 2, rented: 0 },
  { id: "benzopila", name: "Бензопила", price: "5000 тг", total: 3, rented: 0 },
  { id: "svarochnyi-poluavtomat", name: "Сварочный полуавтомат", price: "5000 тг", total: 2, rented: 0 },
  { id: "shtroborez", name: "Штроборез", price: "4000 тг", total: 2, rented: 0 },
  { id: "lestnica", name: "Лестница", price: "5000 тг", total: 3, rented: 0 },
  { id: "udlinitel-30", name: "Удлинитель 30 м", price: "1000 тг", total: 5, rented: 0 },
  { id: "udlinitel-50", name: "Удлинитель 50 м", price: "2000 тг", total: 4, rented: 0 },
  { id: "izmelchitel-zubr", name: "Измельчитель ЗУБР", price: "7000 тг", total: 1, rented: 0 },
  { id: "moishchik-okon", name: "Мойщик окон", price: "5000 тг", total: 2, rented: 0 }
];

const cards = document.querySelector("#cards");
const emptyState = document.querySelector("#emptyState");
const availableCount = document.querySelector("#availableCount");
const rentedCount = document.querySelector("#rentedCount");
const dueTodayCount = document.querySelector("#dueTodayCount");
const toolsCount = document.querySelector("#toolsCount");
const freeBadge = document.querySelector("#freeBadge");
const rentedBadge = document.querySelector("#rentedBadge");
const catalogBadge = document.querySelector("#catalogBadge");
const searchInput = document.querySelector("#searchInput");
const searchLabel = document.querySelector("#searchLabel");
const message = document.querySelector("#message");
const addToolButton = document.querySelector("#addToolButton");
const notificationButton = document.querySelector("#notificationButton");
const tabButtons = Array.from(document.querySelectorAll(".tab"));

const rentDialog = document.querySelector("#rentDialog");
const rentForm = document.querySelector("#rentForm");
const rentDialogTitle = document.querySelector("#rentDialogTitle");
const closeRentDialogButton = document.querySelector("#closeRentDialogButton");
const cancelRentButton = document.querySelector("#cancelRentButton");
const rentFormError = document.querySelector("#rentFormError");
const renterNameInput = document.querySelector("#renterNameInput");
const renterPhoneInput = document.querySelector("#renterPhoneInput");
const renterPhotoInput = document.querySelector("#renterPhotoInput");
const rentalDaysInput = document.querySelector("#rentalDaysInput");

const toolDialog = document.querySelector("#toolDialog");
const toolForm = document.querySelector("#toolForm");
const toolDialogTitle = document.querySelector("#toolDialogTitle");
const closeToolDialogButton = document.querySelector("#closeToolDialogButton");
const cancelToolButton = document.querySelector("#cancelToolButton");
const toolFormError = document.querySelector("#toolFormError");
const toolNameInput = document.querySelector("#toolNameInput");
const toolPriceInput = document.querySelector("#toolPriceInput");
const toolTotalInput = document.querySelector("#toolTotalInput");
const toolPasswordInput = document.querySelector("#toolPasswordInput");

let tools = loadTools();
let rentals = loadRentals();
let notificationState = loadNotificationState();
let activeTab = "free";
let selectedToolId = null;
let editingToolId = null;
let messageTimer = null;

syncRentedCounts();
saveData(false);
render();
updateNotificationButton();
checkReturnNotifications(false);
setInterval(() => {
  renderStats();
  checkReturnNotifications(false);
}, 60 * 1000);

addToolButton.addEventListener("click", () => openToolDialog());
notificationButton.addEventListener("click", requestNotificationAccess);
searchInput.addEventListener("input", render);

cards.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  if (button.dataset.action === "open-rent") {
    openRentDialog(button.dataset.id);
  }

  if (button.dataset.action === "return-rental") {
    returnRental(button.dataset.id);
  }

  if (button.dataset.action === "edit-tool") {
    const tool = getTool(button.dataset.id);
    if (tool) {
      openToolDialog(tool);
    }
  }

  if (button.dataset.action === "delete-tool") {
    deleteTool(button.dataset.id);
  }
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeTab = button.dataset.tab;
    searchInput.value = "";
    render();
  });
});

rentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  await saveRentalFromForm();
});

closeRentDialogButton.addEventListener("click", closeRentDialog);
cancelRentButton.addEventListener("click", closeRentDialog);
rentDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeRentDialog();
});

toolForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveToolFromForm();
});

closeToolDialogButton.addEventListener("click", closeToolDialog);
cancelToolButton.addEventListener("click", closeToolDialog);
toolDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeToolDialog();
});

function loadTools() {
  try {
    const rawData = localStorage.getItem(TOOLS_KEY);

    if (rawData !== null) {
      const saved = JSON.parse(rawData);

      if (Array.isArray(saved)) {
        const normalized = saved.map(normalizeTool).filter(Boolean);
        if (normalized.length > 0) {
          return normalized;
        }
      }
    }
  } catch (error) {
    console.warn("Не удалось прочитать позиции", error);
  }

  return DEFAULT_TOOLS.map((tool) => ({ ...tool }));
}

function loadRentals() {
  try {
    const rawData = localStorage.getItem(RENTALS_KEY);

    if (rawData !== null) {
      const saved = JSON.parse(rawData);

      if (Array.isArray(saved)) {
        return saved.map(normalizeRental).filter(Boolean);
      }
    }
  } catch (error) {
    console.warn("Не удалось прочитать аренды", error);
  }

  return [];
}

function loadNotificationState() {
  try {
    const rawData = localStorage.getItem(NOTIFICATIONS_KEY);
    const saved = rawData ? JSON.parse(rawData) : {};
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    return {};
  }
}

function normalizeTool(tool) {
  if (!tool || typeof tool.name !== "string" || typeof tool.price !== "string") {
    return null;
  }

  const name = tool.name.trim();
  const price = tool.price.trim();

  if (!name || !price) {
    return null;
  }

  return {
    id: typeof tool.id === "string" && tool.id ? tool.id : createId(),
    name,
    price,
    total: Math.max(0, Math.floor(Number(tool.total) || 0)),
    rented: Math.max(0, Math.floor(Number(tool.rented) || 0))
  };
}

function normalizeRental(rental) {
  if (!rental || typeof rental.toolId !== "string" || typeof rental.renterName !== "string") {
    return null;
  }

  const tool = tools.find((item) => item.id === rental.toolId);
  const issuedAt = new Date(rental.issuedAt);
  const dueAt = new Date(rental.dueAt);

  if (!tool || Number.isNaN(issuedAt.getTime()) || Number.isNaN(dueAt.getTime())) {
    return null;
  }

  return {
    id: typeof rental.id === "string" && rental.id ? rental.id : createId(),
    toolId: rental.toolId,
    toolName: typeof rental.toolName === "string" && rental.toolName ? rental.toolName : tool.name,
    price: typeof rental.price === "string" && rental.price ? rental.price : tool.price,
    renterName: rental.renterName.trim(),
    renterPhone: typeof rental.renterPhone === "string" ? rental.renterPhone.trim() : "",
    renterPhoto: typeof rental.renterPhoto === "string" ? rental.renterPhoto : "",
    days: Math.max(1, Math.floor(Number(rental.days) || 1)),
    issuedAt: issuedAt.toISOString(),
    dueAt: dueAt.toISOString()
  };
}

function saveData(showError = true) {
  try {
    localStorage.setItem(TOOLS_KEY, JSON.stringify(tools));
    localStorage.setItem(RENTALS_KEY, JSON.stringify(rentals));
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notificationState));
    return true;
  } catch (error) {
    console.warn("Не удалось сохранить данные", error);

    if (showError) {
      showMessage("Не удалось сохранить данные. Фото может быть слишком большим.", true);
    }

    return false;
  }
}

function syncRentedCounts() {
  tools.forEach((tool) => {
    tool.rented = rentals.filter((rental) => rental.toolId === tool.id).length;
  });
}

function render() {
  syncRentedCounts();
  renderStats();
  renderTabs();
  renderCards();
}

function renderStats() {
  const free = tools.reduce((sum, tool) => sum + getAvailable(tool), 0);
  const rented = rentals.length;
  const dueToday = rentals.filter((rental) => isDueToday(rental)).length;

  availableCount.textContent = free;
  rentedCount.textContent = rented;
  dueTodayCount.textContent = dueToday;
  toolsCount.textContent = tools.length;
  freeBadge.textContent = tools.filter((tool) => getAvailable(tool) > 0).length;
  rentedBadge.textContent = rentals.length;
  catalogBadge.textContent = tools.length;
}

function renderTabs() {
  tabButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === activeTab);
  });

  addToolButton.hidden = activeTab !== "catalog";
  searchLabel.textContent = activeTab === "rented" ? "Поиск по клиенту или инструменту" : "Поиск по названию";
  searchInput.placeholder = activeTab === "rented" ? "Например: Иван или перфоратор" : "Например: болгарка";
}

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  cards.innerHTML = "";

  let items = [];

  if (activeTab === "free") {
    items = tools
      .filter((tool) => getAvailable(tool) > 0)
      .filter((tool) => tool.name.toLowerCase().includes(query));
    items.forEach((tool) => cards.appendChild(createToolCard(tool, "free")));
  }

  if (activeTab === "rented") {
    items = rentals
      .slice()
      .sort((first, second) => new Date(first.dueAt) - new Date(second.dueAt))
      .filter((rental) => rental.toolName.toLowerCase().includes(query) || rental.renterName.toLowerCase().includes(query) || rental.renterPhone.toLowerCase().includes(query));
    items.forEach((rental) => cards.appendChild(createRentalCard(rental)));
  }

  if (activeTab === "catalog") {
    items = tools.filter((tool) => tool.name.toLowerCase().includes(query));
    items.forEach((tool) => cards.appendChild(createToolCard(tool, "catalog")));
  }

  emptyState.classList.toggle("is-visible", items.length === 0);
}

function createToolCard(tool, mode) {
  const available = getAvailable(tool);
  const rentedPercent = tool.total === 0 ? 0 : Math.round((tool.rented / tool.total) * 100);
  const card = createElement("article", "tool-card" + (available === 0 ? " is-empty" : ""));
  const cardTop = createElement("div", "card-top");
  const textBlock = document.createElement("div");
  const title = createElement("h2", "", tool.name);
  const price = createElement("p", "price", formatPrice(tool.price));
  const status = createElement("span", "status " + (available > 0 ? "available" : "unavailable"), available > 0 ? "Свободно" : "Нет");

  textBlock.append(title, price);
  cardTop.append(textBlock, status);

  const quantityGrid = createElement("div", "quantity-grid");
  quantityGrid.setAttribute("aria-label", "Количество");
  appendInfo(quantityGrid, "Всего", tool.total);
  appendInfo(quantityGrid, "В аренде", tool.rented);
  appendInfo(quantityGrid, "Свободно", available);

  const meter = createElement("div", "meter");
  meter.setAttribute("aria-hidden", "true");
  const meterFill = document.createElement("span");
  meterFill.style.width = Math.min(100, rentedPercent) + "%";
  meter.appendChild(meterFill);

  const actions = createElement("div", "card-actions" + (mode === "free" ? " single" : ""));

  if (mode === "free") {
    actions.append(createActionButton("Выдать", "btn btn-primary", "open-rent", tool.id));
  }

  if (mode === "catalog") {
    actions.append(
      createActionButton("Редактировать", "btn btn-muted", "edit-tool", tool.id),
      createActionButton("Удалить", "btn btn-danger", "delete-tool", tool.id)
    );
  }

  card.append(cardTop, quantityGrid, meter, actions);
  return card;
}

function createRentalCard(rental) {
  const dueInfo = getDueInfo(rental);
  const cardClass = dueInfo.overdue ? "rental-card is-overdue" : dueInfo.dueToday ? "rental-card is-due-today" : "rental-card";
  const card = createElement("article", cardClass);
  const cardTop = createElement("div", "card-top");
  const textBlock = document.createElement("div");
  const title = createElement("h2", "", rental.toolName);
  const price = createElement("p", "price", formatPrice(rental.price));
  const statusClass = dueInfo.overdue ? "status overdue" : dueInfo.dueToday ? "status warning" : "status available";
  const status = createElement("span", statusClass, dueInfo.label);

  textBlock.append(title, price);
  cardTop.append(textBlock, status);

  const clientBlock = createElement("div", "client-block");
  const photo = document.createElement("img");
  photo.className = "id-photo";
  photo.src = rental.renterPhoto;
  photo.alt = "Фото удостоверения";
  const clientText = document.createElement("div");
  clientText.append(
    createElement("p", "client-name", rental.renterName),
    createElement("p", "client-phone", rental.renterPhone || "Телефон не указан")
  );
  clientBlock.append(photo, clientText);

  const rentalGrid = createElement("div", "rental-grid");
  appendInfo(rentalGrid, "Выдан", formatDateTime(rental.issuedAt));
  appendInfo(rentalGrid, "Вернуть до", formatDateTime(rental.dueAt));
  appendInfo(rentalGrid, "Срок", rental.days + " сут.");
  appendInfo(rentalGrid, "Осталось", dueInfo.remainingText);

  const actions = createElement("div", "card-actions single");
  actions.append(createActionButton("Вернуть", "btn btn-secondary", "return-rental", rental.id));

  card.append(cardTop, clientBlock, rentalGrid, actions);
  return card;
}

function appendInfo(parent, label, value) {
  const item = document.createElement("div");
  item.append(createElement("span", "", label), createElement("strong", "", value));
  parent.appendChild(item);
}

function createActionButton(label, className, action, id) {
  const button = createElement("button", className, label);
  button.type = "button";
  button.dataset.action = action;
  button.dataset.id = id;
  return button;
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function openRentDialog(toolId) {
  const tool = getTool(toolId);

  if (!tool || getAvailable(tool) <= 0) {
    showMessage("Нет свободных единиц для выдачи.", true);
    return;
  }

  selectedToolId = tool.id;
  rentDialogTitle.textContent = "Выдать: " + tool.name;
  rentForm.reset();
  rentalDaysInput.value = "1";
  rentFormError.textContent = "";
  rentDialog.showModal();
  renterNameInput.focus();
}

function closeRentDialog() {
  rentDialog.close();
  rentForm.reset();
  rentFormError.textContent = "";
  selectedToolId = null;
}

async function saveRentalFromForm() {
  const tool = getTool(selectedToolId);
  const renterName = renterNameInput.value.trim();
  const renterPhone = renterPhoneInput.value.trim();
  const days = Number(rentalDaysInput.value);
  const photoFile = renterPhotoInput.files && renterPhotoInput.files[0];

  if (!tool || getAvailable(tool) <= 0) {
    showRentError("Инструмент уже недоступен.");
    return;
  }

  if (!renterName) {
    showRentError("Введите имя клиента.");
    return;
  }

  if (!renterPhone) {
    showRentError("Введите номер телефона.");
    return;
  }

  if (!photoFile) {
    showRentError("Загрузите фото удостоверения.");
    return;
  }

  if (!Number.isInteger(days) || days < 1 || days > 365) {
    showRentError("Срок аренды должен быть от 1 до 365 суток.");
    return;
  }

  showRentError("");
  const submitButton = rentForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Сохраняю...";

  try {
    const photoData = await readPhoto(photoFile);
    const issuedAt = new Date();
    const dueAt = new Date(issuedAt.getTime() + days * DAY_MS);
    const rental = {
      id: createId(),
      toolId: tool.id,
      toolName: tool.name,
      price: tool.price,
      renterName,
      renterPhone,
      renterPhoto: photoData,
      days,
      issuedAt: issuedAt.toISOString(),
      dueAt: dueAt.toISOString()
    };

    rentals.push(rental);
    syncRentedCounts();

    if (!saveData()) {
      rentals = rentals.filter((item) => item.id !== rental.id);
      syncRentedCounts();
      return;
    }

    closeRentDialog();
    activeTab = "rented";
    render();
    showMessage("Выдано: " + tool.name + ".");
    checkReturnNotifications(false);
  } catch (error) {
    console.warn(error);
    showRentError("Не удалось прочитать фото. Попробуйте другое изображение.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Выдать";
  }
}

function returnRental(rentalId) {
  const rental = rentals.find((item) => item.id === rentalId);

  if (!rental) {
    showMessage("Аренда не найдена.", true);
    return;
  }

  const confirmed = confirm("Вернуть " + rental.toolName + " от клиента " + rental.renterName + "?");

  if (!confirmed) {
    return;
  }

  rentals = rentals.filter((item) => item.id !== rental.id);
  delete notificationState[rental.id];
  syncRentedCounts();
  saveData();
  render();
  showMessage("Возвращено: " + rental.toolName + ".");
}

function openToolDialog(tool = null) {
  editingToolId = tool ? tool.id : null;
  toolDialogTitle.textContent = tool ? "Редактировать позицию" : "Добавить позицию";
  toolNameInput.value = tool ? tool.name : "";
  toolPriceInput.value = tool ? tool.price : "";
  toolTotalInput.value = tool ? tool.total : 1;
  toolPasswordInput.value = "";
  toolFormError.textContent = "";
  toolDialog.showModal();
  toolNameInput.focus();
}

function closeToolDialog() {
  toolDialog.close();
  toolForm.reset();
  toolFormError.textContent = "";
  editingToolId = null;
}

function saveToolFromForm() {
  const name = toolNameInput.value.trim();
  const price = toolPriceInput.value.trim();
  const total = Number(toolTotalInput.value);
  const password = toolPasswordInput.value.trim();
  const existingTool = editingToolId ? getTool(editingToolId) : null;
  const rentedNow = existingTool ? existingTool.rented : 0;

  if (password !== ADMIN_PASSWORD) {
    showToolError("Неверный пароль.");
    return;
  }

  if (!name) {
    showToolError("Введите название инструмента.");
    return;
  }

  if (!price) {
    showToolError("Введите цену аренды.");
    return;
  }

  if (!Number.isInteger(total) || total < 0) {
    showToolError("Общее количество должно быть целым числом от 0.");
    return;
  }

  if (total < rentedNow) {
    showToolError("Всего не может быть меньше, чем уже в аренде: " + rentedNow + ".");
    return;
  }

  if (editingToolId) {
    tools = tools.map((tool) => tool.id === editingToolId ? { ...tool, name, price, total } : tool);
    rentals = rentals.map((rental) => rental.toolId === editingToolId ? { ...rental, toolName: name, price } : rental);
    showMessage("Позиция обновлена: " + name + ".");
  } else {
    tools.push({ id: createId(), name, price, total, rented: 0 });
    showMessage("Позиция добавлена: " + name + ".");
  }

  syncRentedCounts();
  saveData();
  closeToolDialog();
  render();
}

function deleteTool(toolId) {
  const tool = getTool(toolId);

  if (!tool) {
    showMessage("Позиция не найдена.", true);
    return;
  }

  if (tool.rented > 0) {
    showMessage("Нельзя удалить позицию, пока инструмент в аренде.", true);
    return;
  }

  const password = prompt("Введите пароль для удаления:");

  if (password !== ADMIN_PASSWORD) {
    showMessage("Неверный пароль.", true);
    return;
  }

  const confirmed = confirm("Удалить " + tool.name + " из каталога?");

  if (!confirmed) {
    return;
  }

  tools = tools.filter((item) => item.id !== tool.id);
  saveData();
  render();
  showMessage("Удалено: " + tool.name + ".");
}

function showRentError(text) {
  rentFormError.textContent = text;
}

function showToolError(text) {
  toolFormError.textContent = text;
}

function showMessage(text, isError = false) {
  clearTimeout(messageTimer);
  message.textContent = text;
  message.classList.toggle("is-error", isError);

  messageTimer = setTimeout(() => {
    message.textContent = "";
    message.classList.remove("is-error");
  }, 3600);
}

async function readPhoto(file) {
  const dataUrl = await readFileAsDataUrl(file);

  if (!file.type || !file.type.startsWith("image/")) {
    return dataUrl;
  }

  return compressImage(dataUrl);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function compressImage(dataUrl) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const maxSide = 1100;
      const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.78));
    };
    image.onerror = () => resolve(dataUrl);
    image.src = dataUrl;
  });
}

async function requestNotificationAccess() {
  if (!("Notification" in window)) {
    showMessage("Этот браузер не поддерживает уведомления.", true);
    return;
  }

  const permission = await Notification.requestPermission();
  updateNotificationButton();

  if (permission === "granted") {
    showMessage("Уведомления включены.");
    checkReturnNotifications(true);
  } else {
    showMessage("Уведомления не разрешены. Напоминания будут видны только внутри приложения.", true);
  }
}

function updateNotificationButton() {
  if (!("Notification" in window)) {
    notificationButton.textContent = "Без уведомлений";
    notificationButton.disabled = true;
    return;
  }

  notificationButton.textContent = Notification.permission === "granted" ? "Уведомления включены" : "Уведомления";
}

function checkReturnNotifications(forceCheck) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return;
  }

  const now = new Date();
  let changed = false;

  rentals.forEach((rental) => {
    if (!shouldNotifyRental(rental, now)) {
      return;
    }

    const lastNotified = Number(notificationState[rental.id] || 0);

    if (!forceCheck && lastNotified && now.getTime() - lastNotified < NOTIFICATION_INTERVAL_MS) {
      return;
    }

    new Notification("Пора забрать инструмент", {
      body: rental.toolName + " — клиент: " + rental.renterName + ". Телефон: " + (rental.renterPhone || "не указан")
    });

    notificationState[rental.id] = now.getTime();
    changed = true;
  });

  if (changed) {
    saveData(false);
  }
}

function shouldNotifyRental(rental, now) {
  const due = new Date(rental.dueAt);
  const start = new Date(due);
  start.setHours(NOTIFICATION_START_HOUR, 0, 0, 0);

  return now >= start;
}

function getDueInfo(rental) {
  const now = new Date();
  const due = new Date(rental.dueAt);
  const diff = due.getTime() - now.getTime();
  const dueToday = isSameDate(now, due);

  if (diff <= 0) {
    return {
      label: "Просрочено",
      overdue: true,
      dueToday,
      remainingText: "Просрочено на " + formatDuration(Math.abs(diff))
    };
  }

  return {
    label: dueToday ? "Сегодня" : "Активно",
    overdue: false,
    dueToday,
    remainingText: formatDuration(diff)
  };
}

function formatDuration(milliseconds) {
  const totalHours = Math.max(0, Math.ceil(milliseconds / (60 * 60 * 1000)));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  if (days === 0) {
    return hours + " ч";
  }

  if (hours === 0) {
    return days + " сут.";
  }

  return days + " сут. " + hours + " ч";
}

function formatDateTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function isDueToday(rental) {
  return isSameDate(new Date(), new Date(rental.dueAt));
}

function isSameDate(first, second) {
  return first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth() && first.getDate() === second.getDate();
}

function getAvailable(tool) {
  return Math.max(0, tool.total - tool.rented);
}

function getTool(toolId) {
  return tools.find((tool) => tool.id === toolId);
}

function formatPrice(price) {
  return price.toLowerCase().includes("тг") ? price : price + " тг";
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return "id-" + Date.now() + "-" + Math.random().toString(16).slice(2);
}
