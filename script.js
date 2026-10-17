document.addEventListener("DOMContentLoaded", () => {
  const english = document.documentElement.lang === "en";
  const menu = document.getElementById("mobile-menu");
  const nav = document.getElementById("site-nav");
  function closeMenu(returnFocus = false) {
    nav?.classList.remove("active");
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", english ? "Open menu" : "Abrir menú");
    if (returnFocus) menu?.focus();
  }
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("active", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute(
      "aria-label",
      open
        ? english
          ? "Close menu"
          : "Cerrar menú"
        : english
          ? "Open menu"
          : "Abrir menú",
    );
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav?.classList.contains("active"))
      closeMenu(true);
  });
  document.addEventListener("click", (event) => {
    if (
      nav?.classList.contains("active") &&
      !event.target.closest(".site-header")
    )
      closeMenu();
  });
  nav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  window
    .matchMedia("(min-width: 901px)")
    .addEventListener("change", (event) => {
      if (event.matches) closeMenu();
    });

  const questions = document.querySelectorAll(".faq-question");
  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const open = question.getAttribute("aria-expanded") !== "true";
      questions.forEach((other) => {
        const active = other === question && open;
        other.setAttribute("aria-expanded", String(active));
        other.closest(".faq-item").classList.toggle("active", active);
        document.getElementById(other.getAttribute("aria-controls")).hidden =
          !active;
      });
    });
  });

  const form = document.querySelector(".quote-form");
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const preferences = ["destination", "date", "travelers"];
  for (const key of preferences) {
    const field = form.querySelector(`#${key}`);
    const value = params.get(key);
    if (!field || !value) continue;
    if (
      key === "travelers" &&
      (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 30)
    )
      continue;
    field.value = value.slice(0, field.maxLength > 0 ? field.maxLength : 100);
  }
  const languageLink = document.querySelector(".language");
  const accommodation = form.querySelector("#accommodation");
  if (params.has("accommodation") && accommodation) {
    const index = Number(params.get("accommodation"));
    if (
      Number.isInteger(index) &&
      index >= 0 &&
      index < accommodation.options.length
    )
      accommodation.selectedIndex = index;
  }
  function updateLanguageLink() {
    if (!languageLink) return;
    const target = new URL(languageLink.href);
    target.search = "";
    for (const key of preferences) {
      const value = form.querySelector(`#${key}`)?.value.trim();
      if (value) target.searchParams.set(key, value);
    }
    if (accommodation)
      target.searchParams.set(
        "accommodation",
        String(accommodation.selectedIndex),
      );
    languageLink.href = target.href;
  }
  updateLanguageLink();
  form.addEventListener("input", updateLanguageLink);
  form.addEventListener("change", updateLanguageLink);

  const attachment = form.querySelector('input[type="file"]');
  const fileError = document.createElement("p");
  fileError.className = "field-error";
  fileError.id = "file-error";
  fileError.hidden = true;
  fileError.setAttribute("aria-live", "polite");
  attachment.after(fileError);
  function validateAttachment() {
    const tooLarge = Boolean(attachment.files[0]?.size > 10 * 1024 * 1024);
    const message = tooLarge
      ? english
        ? "The attachment must be smaller than 10 MB."
        : "El archivo adjunto debe pesar menos de 10 MB."
      : "";
    attachment.setCustomValidity(message);
    attachment.setAttribute("aria-invalid", String(tooLarge));
    attachment.setAttribute("aria-describedby", "file-error");
    fileError.textContent = message;
    fileError.hidden = !tooLarge;
    return !tooLarge;
  }
  attachment.addEventListener("change", validateAttachment);
  const submit = form.querySelector(".submit-btn");
  submit.dataset.originalLabel = submit.textContent;
  form.addEventListener("submit", (event) => {
    if (!validateAttachment() || !form.reportValidity()) {
      event.preventDefault();
      return;
    }
    submit.disabled = true;
    submit.textContent = english ? "SENDING..." : "ENVIANDO...";
  });
});
window.addEventListener("pageshow", () => {
  const submit = document.querySelector(".submit-btn");
  if (submit) {
    submit.disabled = false;
    if (submit.dataset.originalLabel)
      submit.textContent = submit.dataset.originalLabel;
  }
});
