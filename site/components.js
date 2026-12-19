const pages = [
  { id: "home", href: "index.html", label: "الرئيسية", number: "٠١" },
  { id: "projects", href: "projects.html", label: "الأعمال", number: "٠٢" },
  { id: "experience", href: "experience.html", label: "الخبرة", number: "٠٣" },
];

const themeOptions = [
  { id: "khuzama", label: "خزامى" },
  { id: "neon", label: "نيون" },
  { id: "najd", label: "نجد" },
  { id: "haybah", label: "هيبة" },
  { id: "green", label: "أخضر" },
];

const currentPage = document.body.dataset.page;
if (!pages.some(({ id }) => id === currentPage)) {
  throw new Error(`Unknown portfolio page: ${currentPage}`);
}

document.querySelector("[data-site-header]").innerHTML =
  '<a class="wordmark" href="index.html" aria-label="الصفحة الرئيسية">ع<span>.</span></a>';

document.querySelector("[data-profile-art]").innerHTML = `
  <img class="theme-header-art" data-theme-asset="header" src="themes/khuzama/header.svg" alt="غلاف تعريفي لعبدالعزيز الدمّاس" fetchpriority="high">
  <img class="theme-tagline-art" data-theme-asset="typing" src="themes/khuzama/typing.svg" alt="أصمّم وأبني بالعربية أولًا. من مستعد أن يبني معي؟">
`;

document.querySelector("[data-theme-picker]").innerHTML = `
  <p class="theme-title">اختر ثيمك</p>
  <p class="theme-description">عاين الألوان، ثم أكّد اختيارك للانتقال إلى الصفحة.</p>
  <div class="theme-options" role="group" aria-label="الثيمات المتاحة">
    ${themeOptions.map(({ id, label }) => `
      <button class="theme-orb" type="button" data-theme-choice="${id}" aria-label="${label}" aria-pressed="false"></button>
    `).join("")}
  </div>
  <button class="theme-continue" type="button" data-theme-continue hidden>
    <span data-continue-label>تأكيد الثيم ثم التالي</span><span aria-hidden="true">←</span>
  </button>
  <p class="theme-message" role="status" aria-live="polite"></p>
`;

document.querySelector("[data-footer-art]").innerHTML =
  '<img data-theme-asset="footer" src="themes/khuzama/footer.svg" alt="شكرًا لزيارتك">';

document.querySelector("[data-bottom-nav]").innerHTML = pages.map(({ id, href, label, number }) => `
  <a href="${href}"${id === currentPage ? ' aria-current="page"' : ""}>
    <span class="bottom-number">${number}</span><span>${label}</span>
  </a>
`).join("");

document.querySelector("[data-site-footer]").innerHTML = `
  <span>عبدالعزيز الدمّاس · الرياض</span>
  <div class="footer-links">
    <a href="https://github.com/A00ulaziz">GitHub</a>
    <a href="https://x.com/A00ulaziz">X</a>
    <a href="mailto:abdulazizalahmarid@gmail.com">البريد</a>
  </div>
`;
