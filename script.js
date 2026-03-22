const body = document.body;
const menuToggleButton = document.querySelector(".menu-toggle");
const navigationPanel = document.querySelector(".nav-panel");
const themeToggleButton = document.querySelector(".theme-toggle");
const themeToggleText = document.querySelector(".theme-toggle-text");
const contactForm = document.querySelector("#contact-form");
const feedbackElement = document.querySelector("#form-feedback");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const themeStorageKey = "portfolio-theme";

function updateThemeLabel() {
  const darkModeActive = body.classList.contains("dark-theme");
  themeToggleText.textContent = darkModeActive ? "Tema claro" : "Tema escuro";
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem(themeStorageKey);

  if (savedTheme === "dark") {
    body.classList.add("dark-theme");
  }
}

function closeMobileMenu() {
  navigationPanel.classList.remove("is-open");
  menuToggleButton.setAttribute("aria-expanded", "false");
}

// Mantem a navegacao funcional em telas menores sem depender de bibliotecas externas.
menuToggleButton.addEventListener("click", () => {
  const menuIsOpen = navigationPanel.classList.toggle("is-open");
  menuToggleButton.setAttribute("aria-expanded", String(menuIsOpen));
});

document.querySelectorAll(".nav-panel a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Alterna entre tema claro e escuro conforme sugerido no enunciado.
themeToggleButton.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  localStorage.setItem(themeStorageKey, body.classList.contains("dark-theme") ? "dark" : "light");
  updateThemeLabel();
});

// Valida os campos obrigatorios e simula o envio com limpeza do formulario.
if (contactForm && feedbackElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = contactForm.nome.value.trim();
    const email = contactForm.email.value.trim();
    const mensagem = contactForm.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
      feedbackElement.textContent = "Preencha nome, e-mail e mensagem antes de enviar.";
      feedbackElement.className = "form-feedback error";
      return;
    }

    if (!emailPattern.test(email)) {
      feedbackElement.textContent = "Digite um e-mail valido, como nome@dominio.com.";
      feedbackElement.className = "form-feedback error";
      return;
    }

    contactForm.reset();
    feedbackElement.textContent = "Mensagem enviada com sucesso. Obrigado pelo contato.";
    feedbackElement.className = "form-feedback success";
  });
}

applySavedTheme();
updateThemeLabel();
