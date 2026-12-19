const themes = new Set(["khuzama", "neon", "najd", "haybah", "green"]);
const storageKey = "a00ulaziz-theme";
const themeButtons = document.querySelectorAll("[data-theme-choice]");
const continueButton = document.querySelector("[data-theme-continue]");
const continueLabel = document.querySelector("[data-continue-label]");
const description = document.querySelector(".theme-description");
const message = document.querySelector(".theme-message");
const body = document.body;

function readStoredTheme() {
  const stores = [];
  try {
    stores.push(localStorage);
  } catch {
    // Continue with session storage when persistent storage is unavailable.
  }
  try {
    stores.push(sessionStorage);
  } catch {
    // The theme chooser remains usable without browser storage.
  }

  for (const storage of stores) {
    try {
      const theme = storage.getItem(storageKey);
      if (themes.has(theme)) return theme;
    } catch {
      continue;
    }
  }
  return null;
}

function setTheme(theme, markSelected = true) {
  const selectedTheme = themes.has(theme) ? theme : "khuzama";
  document.documentElement.dataset.theme = selectedTheme;
  document.querySelectorAll("[data-theme-asset]").forEach((asset) => {
    asset.src = `themes/${selectedTheme}/${asset.dataset.themeAsset}.svg`;
  });
  themeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(markSelected && button.dataset.themeChoice === selectedTheme),
    );
  });
  return selectedTheme;
}

let savedTheme = readStoredTheme();
let pendingTheme = savedTheme;
setTheme(savedTheme || "khuzama", Boolean(savedTheme));
if (savedTheme) {
  body.classList.remove("theme-selection-required");
  description.textContent = "اختر كرة لمعاينة ثيم آخر، ثم أكّد اختيارك لحفظه.";
}

function updateContinueButton() {
  const isInitialSelection = body.classList.contains("theme-selection-required");
  continueButton.hidden = !pendingTheme || (!isInitialSelection && pendingTheme === savedTheme);
  continueLabel.textContent = isInitialSelection ? "تأكيد الثيم ثم التالي" : "اعتماد الثيم";
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pendingTheme = setTheme(button.dataset.themeChoice);
    updateContinueButton();
    message.textContent = pendingTheme === savedTheme
      ? "هذا هو الثيم المعتمد حاليًا."
      : "هذه معاينة للثيم؛ أكّد اختيارك ليُحفَظ.";
  });
});

continueButton.addEventListener("click", () => {
  if (!pendingTheme) return;

  let persistenceMessage = "حُفِظ اختيارك، وسيبقى الثيم ثابتًا عند التنقّل بين الصفحات.";
  try {
    localStorage.setItem(storageKey, pendingTheme);
  } catch {
    try {
      sessionStorage.setItem(storageKey, pendingTheme);
      persistenceMessage = "حُفِظ اختيارك لهذه الجلسة، وسيبقى ثابتًا عند التنقّل بين الصفحات.";
    } catch {
      message.textContent = "تعذّر حفظ الثيم في المتصفح. فعّل التخزين ثم حاول مجددًا.";
      return;
    }
  }

  savedTheme = pendingTheme;
  continueButton.hidden = true;
  body.classList.remove("theme-selection-required");
  description.textContent = "اختر كرة لمعاينة ثيم آخر، ثم أكّد اختيارك لحفظه.";
  message.textContent = persistenceMessage;
});
