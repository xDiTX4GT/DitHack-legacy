alert("Tools sedang dalam perbaikan, estimasi 1 minggu");
const routes = {
  "#home": "page-home",
  "#install": "page-install",
  "#pricing": "page-home",
  "#tokencoy": "page-token",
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

function checkToken() {
  const tokenInput = document.getElementById("tokenInput");
  const checkBtn = document.getElementById("checkBtn");
  const results = document.getElementById("results");
  const statusMsg = document.getElementById("statusMessage");
  const ownerName = document.getElementById("ownerName");
  const expiryDate = document.getElementById("expiryDate");
  const tokenStatus = document.getElementById("tokenStatus");

  const token = tokenInput.value.trim();
  if (!token) {
    statusMsg.textContent = "Masukkan token terlebih dahulu!";
    statusMsg.className = "status invalid";
    results.classList.remove("show");
    return;
  }

  checkBtn.disabled = true;
  checkBtn.innerHTML = '<span class="spinner"></span> Memeriksa...';
  statusMsg.textContent = "Memeriksa token...";
  statusMsg.className = "status loading";
  results.classList.remove("show");

  fetch(`https://api-dithack.up.railway.app/check/${token}`)
    .then((response) => {
      if (response.status === 404) {
        throw new Error("TOKEN_INVALID");
      }
      if (!response.ok) {
        throw new Error("SERVER_ERROR");
      }
      return response.json();
    })

    .then((data) => {
      const expiry = new Date(data.expired);
      const now = new Date();
      const daysRemaining = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));

      ownerName.textContent = data.owner || "Tidak diketahui";
      expiryDate.textContent = expiry.toLocaleDateString("id-ID");

      if (!data.active) {
        tokenStatus.textContent = "❌ TIDAK AKTIF";
      } else if (expiry <= now) {
        tokenStatus.textContent = "⏰ SUDAH EXPIRED";
      } else {
        tokenStatus.textContent = "✅ AKTIF";
      }

      if (!data.active) {
        statusMsg.innerHTML =
          '<i class="fas fa-times-circle"></i> Token tidak aktif';
        statusMsg.className = "status invalid";
      } else if (expiry <= now) {
        statusMsg.innerHTML =
          '<i class="fas fa-times-circle"></i> Token sudah expired';
        statusMsg.className = "status invalid";
      } else {
        statusMsg.innerHTML = `<i class="fas fa-check-circle"></i> Token VALID!<br>Sisa ${daysRemaining} hari penggunaan token.<br>Silakan gunakan hingga ${expiry.toLocaleDateString("id-ID")}`;
        statusMsg.className = "status valid";
      }

      results.classList.add("show");
    })

    .catch((error) => {
      console.error(error);

      ownerName.textContent = "Tidak diketahui";
      expiryDate.textContent = "-";

      if (error.message === "TOKEN_INVALID") {
        tokenStatus.textContent = "❌ TIDAK VALID";
        statusMsg.innerHTML =
          '<i class="fas fa-times-circle"></i> Token tidak valid';
      } else {
        tokenStatus.textContent = "⚠️ ERROR";
        statusMsg.innerHTML =
          '<i class="fas fa-exclamation-triangle"></i> Server error, hubungi admin';
      }

      statusMsg.className = "status invalid";
      results.classList.add("show");
    })

    .finally(() => {
      checkBtn.disabled = false;
      checkBtn.innerHTML = '<i class="fas fa-search"></i> Cek Token';
    });
}

if (document.getElementById("tokenForm")) {
  document.getElementById("tokenForm").addEventListener("submit", (e) => {
    e.preventDefault();
    checkToken();
  });

  document.getElementById("tokenInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      checkToken();
    }
  });
}
