const routes = {
  "#home": "page-home",
  "#install": "page-install",
  "#pricing": "page-home",
  "#warnings": "page-install",
  "#qna": "page-install",
  "#contact": "page-home",
  "#tutorial": "page-install",
};

let currentPageId = null;

function handleRoute() {
  const hash = window.location.hash || "#home";
  const targetPage = routes[hash];

  const currentPage = document.querySelector(".page.active");
  const nextPage = document.getElementById(targetPage);

  const isSamePage = currentPage && currentPage.id === targetPage;

  document.querySelectorAll(".page").forEach((p) => {
    p.classList.remove("active");
  });

  if (nextPage) nextPage.classList.add("active");

  const section = document.querySelector(hash);
  if (section) {
    requestAnimationFrame(() => {
      scrollToSection(section, isSamePage);
    });
  }

  currentPageId = targetPage;
}

function scrollToSection(el, smooth = true) {
  const y = el.getBoundingClientRect().top + window.scrollY - 80;

  if (!smooth) {
    document.documentElement.style.scrollBehavior = "auto";
  }

  window.scrollTo({
    top: y,
    behavior: smooth ? "smooth" : "auto",
  });

  if (!smooth) {
    setTimeout(() => {
      document.documentElement.style.scrollBehavior = "smooth";
    }, 50);
  }
}

window.addEventListener("hashchange", handleRoute);
window.addEventListener("load", handleRoute);

function copyScript() {
  const scriptCode = document.getElementById("scriptCode").textContent;
  const copyBtn = document.getElementById("copyBtn");
  const copyText = copyBtn.querySelector(".copy-text");
  const copyIcon = copyBtn.querySelector(".copy-icon");

  function onSuccess() {
    copyText.textContent = "Tersalin! ✓";
    copyBtn.classList.add("copied");
    setTimeout(() => {
      copyText.textContent = "Salin Script";
      copyIcon.innerHTML = '<i class="fas fa-copy"></i>';
      copyBtn.classList.remove("copied");
    }, 2000);
  }

  function onError() {
    copyText.textContent = "Gagal!";
    copyBtn.classList.add("error");
    setTimeout(() => {
      copyText.textContent = "Salin Script";
      copyIcon.innerHTML = '<i class="fas fa-copy"></i>';
      copyBtn.classList.remove("error");
    }, 2000);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(scriptCode).then(onSuccess).catch(onError);
  } else {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = scriptCode;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      success ? onSuccess() : onError();
    } catch (err) {
      onError();
    }
  }
}

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar?.classList.toggle("scrolled", window.scrollY > 50);
});

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle?.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navMenu?.classList.toggle("active");
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});
function closeMenu() {
  navToggle.classList.remove("active");
  navMenu.classList.remove("active");
}

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", closeMenu);
});
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    closeMenu();
  }
});
