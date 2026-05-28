// DitHack!
// Developer: ADITHYA

(function () {
  "use strict";

  // =====================================================
  // DEVICE ID — buat/ambil UUID persisten dari localStorage
  // =====================================================

  function getOrCreateDeviceId() {
    const KEY = "dithack_device_id";
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
      });
      localStorage.setItem(KEY, id);
    }
    return id;
  }

  const DEVICE_ID = getOrCreateDeviceId();

  // =====================================================
  // LICENSE + DEVICE BINDING
  // Binding dilakukan saat login dengan mengirim header
  // x-device-id ke endpoint proxy. Backend langsung bind
  // device_id ke token pada request pertama.
  // =====================================================

  async function validateLicense(licenseCode) {
    try {
      // Step 1: cek validitas token
      const checkRes = await fetch(`https://api-dithack.up.railway.app/check/${licenseCode}`);

      if (checkRes.status === 404) {
        return { valid: false, message: "Token tidak valid!" };
      }
      if (!checkRes.ok) {
        return { valid: false, message: "Server error, hubungi admin!" };
      }

      const data = await checkRes.json();

      if (!data.active) {
        return { valid: false, message: "Token tidak aktif!" };
      }
      if (new Date(data.expired) < new Date()) {
        return { valid: false, message: "Token sudah expired pada " + data.expired };
      }

      // Step 2: lakukan device binding eksplisit saat login.
      // Kirim request ke /quizizz dengan pin sentinel "__bind__".
      // Backend akan:
      //   - bind device jika token belum ter-bind  → status apapun selain 409 = OK
      //   - izinkan jika device_id sama            → OK
      //   - tolak dengan 409 jika device_id beda  → ERROR
      const bindRes = await fetch(
        "https://api-dithack.up.railway.app/quizizz?pin=__bind__",
        {
          headers: {
            Authorization: "Bearer " + licenseCode,
            "x-device-id": DEVICE_ID,
          },
        },
      );

      if (bindRes.status === 409) {
        const err = await bindRes.json().catch(() => ({}));
        return {
          valid: false,
          message: err.detail || "Token sudah digunakan di perangkat lain. Hubungi admin untuk reset.",
        };
      }

      if (bindRes.status === 403) {
        return { valid: false, message: "Token tidak aktif / expired." };
      }

      // 200, 404 (pin dummy), 500 → binding sukses, lanjut
      return {
        valid: true,
        message: "Selamat datang " + data.owner + "!",
        owner: data.owner,
      };

    } catch (error) {
      console.error("[License] Validation error:", error);
      return {
        valid: false,
        message: "Error validasi Token. Pastikan terhubung internet!",
      };
    }
  }

  // =====================================================
  // LOGOUT — reset binding di server + bersihkan lokal
  // =====================================================

  async function doLogout() {
    const token = localStorage.getItem("auth");

    if (token) {
      try {
        await fetch("https://api-dithack.up.railway.app/logout", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "x-device-id": DEVICE_ID,
            "Content-Type": "application/json",
          },
        });
      } catch (e) {
        console.warn("[Logout] Request gagal (offline?):", e);
        // Tetap lanjut logout lokal
      }
    }

    localStorage.removeItem("auth");

    // Tutup frame utama
    const frame = document.getElementById("quizizz-hack-frame");
    if (frame) frame.remove();
    const toggleBtn = document.getElementById("quizizz-hack-toggle");
    if (toggleBtn) toggleBtn.remove();

    // Kembali ke login modal
    checkLicense();
  }

  // =====================================================
  // KONFIRMASI LOGOUT
  // =====================================================

  function showLogoutConfirm() {
    const old = document.getElementById("dithack-logout-confirm");
    if (old) old.remove();

    const isMobile = window.innerWidth <= 480;

    const overlay = document.createElement("div");
    overlay.id = "dithack-logout-confirm";
    overlay.style.cssText = `
      position: fixed !important; inset: 0 !important;
      background: rgba(0,0,0,0.65) !important;
      display: flex !important; align-items: center !important;
      justify-content: center !important;
      z-index: 99999999 !important;
      font-family: 'Segoe UI', Inter, system-ui, sans-serif !important;
      padding: 10px !important;
    `;

    const box = document.createElement("div");
    box.style.cssText = `
      background: #ffffff !important;
      border-radius: 12px !important;
      padding: ${isMobile ? "20px 16px" : "24px 20px"} !important;
      max-width: 300px !important; width: 90% !important;
      text-align: center !important;
      box-shadow: 0 8px 32px rgba(0,0,0,0.25) !important;
      border: 1px solid #e5e7eb !important;
    `;

    const titleEl = document.createElement("div");
    titleEl.style.cssText = `
      font-size: ${isMobile ? "15px" : "16px"} !important;
      font-weight: 700 !important; color: #111 !important;
      margin-bottom: 6px !important;
    `;
    titleEl.textContent = "Yakin mau logout?";

    const desc = document.createElement("div");
    desc.style.cssText = `
      font-size: ${isMobile ? "12px" : "13px"} !important;
      color: #6b7280 !important; margin-bottom: 20px !important;
      line-height: 1.5 !important;
    `;
    desc.textContent = "Token ini akan dilepas dari perangkat ini. Kamu bisa login kembali kapan saja.";

    const btnWrap = document.createElement("div");
    btnWrap.style.cssText = "display: flex !important; gap: 10px !important;";

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Batal";
    cancelBtn.style.cssText = `
      flex: 1 !important; padding: 10px !important;
      border-radius: 8px !important;
      border: 1px solid #d1d5db !important;
      background: #f9fafb !important; color: #374151 !important;
      font-size: ${isMobile ? "13px" : "14px"} !important;
      font-weight: 600 !important; cursor: pointer !important;
    `;
    cancelBtn.onclick = () => overlay.remove();

    const confirmBtn = document.createElement("button");
    confirmBtn.style.cssText = `
      flex: 1 !important; padding: 10px !important;
      border-radius: 8px !important; border: none !important;
      background: #ef4444 !important; color: #fff !important;
      font-size: ${isMobile ? "13px" : "14px"} !important;
      font-weight: 700 !important; cursor: pointer !important;
      display: flex !important; align-items: center !important;
      justify-content: center !important; gap: 6px !important;
    `;
    confirmBtn.innerHTML =
      '<i class="fa-solid fa-arrow-right-from-bracket" style="font-size:13px"></i>Logout';

    confirmBtn.onclick = async () => {
      overlay.remove();
      confirmBtn.disabled = true;
      await doLogout();
    };

    btnWrap.appendChild(cancelBtn);
    btnWrap.appendChild(confirmBtn);

    box.appendChild(titleEl);
    box.appendChild(desc);
    box.appendChild(btnWrap);
    overlay.appendChild(box);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);
  }

  // =====================================================
  // LOGIN MODAL
  // =====================================================

  function createLicenseModal() {
    const existingModal = document.getElementById("dithack-license-modal");
    if (existingModal) existingModal.remove();

    const isMobile = window.innerWidth <= 480;
    const fs = isMobile ? "12px" : "13px";
    const pad = isMobile ? "8px 10px" : "10px 12px";

    const overlay = document.createElement("div");
    overlay.id = "dithack-license-modal";
    overlay.style.cssText = `
      position: fixed !important; top: 0 !important; left: 0 !important;
      right: 0 !important; bottom: 0 !important;
      background: rgba(0,0,0,0.85) !important;
      display: flex !important; align-items: center !important;
      justify-content: center !important; z-index: 9999999 !important;
      font-family: 'Segoe UI', Inter, system-ui, sans-serif !important;
      padding: 10px !important;
    `;

    const modal = document.createElement("div");
    modal.style.cssText = `
      background: #ffffff !important; padding: ${isMobile ? "16px" : "20px"} !important;
      border-radius: 10px !important; text-align: center !important;
      max-width: 350px !important; width: 90% !important;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2) !important;
      border: 1px solid #ddd !important;
    `;

    const title = document.createElement("h2");
    title.textContent = "DitHack!";
    title.style.cssText = `
      color: #333 !important;
      margin: 0 0 ${isMobile ? "12px" : "14px"} 0 !important;
      font-size: ${isMobile ? "18px" : "20px"} !important;
      font-weight: bold !important;
    `;

    const input = document.createElement("input");
    input.type = "text";
    input.id = "dithack-license-input";
    input.placeholder = "Token Anda";
    input.style.cssText = `
      width: 100% !important; padding: ${pad} !important;
      border-radius: 6px !important; border: 1px solid #000 !important;
      background: #fff !important; color: #333 !important;
      font-size: ${fs} !important; outline: none !important;
      box-sizing: border-box !important;
      margin-bottom: ${isMobile ? "8px" : "10px"} !important;
      text-align: center !important;
    `;

    // Pesan error/sukses — bisa multiline (device conflict cenderung panjang)
    const message = document.createElement("div");
    message.id = "dithack-license-message";
    message.style.cssText = `
      font-size: ${fs} !important;
      margin-top: ${isMobile ? "4px" : "6px"} !important;
      min-height: 18px !important;
      line-height: 1.5 !important;
      word-break: break-word !important;
    `;

    const submitBtn = document.createElement("button");
    submitBtn.textContent = "Login";
    submitBtn.id = "dithack-license-submit";
    submitBtn.style.cssText = `
      width: 100% !important; padding: ${isMobile ? "8px" : "10px"} !important;
      border-radius: 6px !important; border: none !important;
      background: #0066ff !important; color: white !important;
      font-size: ${fs} !important; font-weight: bold !important;
      cursor: pointer !important;
    `;

    const infoText = document.createElement("p");
    infoText.innerHTML =
      'Belum punya token? <a href="https://dithack.vercel.app" target="_blank" style="color:#4b4bff;text-decoration:none;">Beli di sini</a>';
    infoText.style.cssText = `
      color: #666 !important;
      font-size: ${isMobile ? "11px" : "12px"} !important;
      margin-top: ${isMobile ? "6px" : "8px"} !important;
    `;

    modal.appendChild(title);
    modal.appendChild(input);
    modal.appendChild(submitBtn);
    modal.appendChild(message);
    modal.appendChild(infoText);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // ── Submit handler ───────────────────────────────────────
    submitBtn.onclick = async () => {
      const code = input.value.trim();
      if (!code) {
        message.textContent = "Masukkan Token terlebih dahulu!";
        message.style.color = "#ef4444";
        return;
      }

      submitBtn.textContent = "Memvalidasi...";
      submitBtn.disabled = true;
      submitBtn.style.opacity = "0.7";
      message.textContent = "";

      const result = await validateLicense(code);

      if (result.valid) {
        message.style.color = "#16a34a";
        message.textContent = result.message;
        submitBtn.textContent = "Aktif!";
        submitBtn.style.background = "#16a34a";
        submitBtn.style.opacity = "1";

        localStorage.setItem("auth", code);

        setTimeout(() => {
          overlay.remove();
          initMainApp();
        }, 1200);
      } else {
        // Tampilkan pesan error — merah lebih tebal untuk device conflict
        message.style.color = "#dc2626";
        message.textContent = result.message;
        submitBtn.textContent = "Login";
        submitBtn.disabled = false;
        submitBtn.style.opacity = "1";
      }
    };

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") submitBtn.click();
    });

    setTimeout(() => input.focus(), 100);
    return overlay;
  }

  function checkLicense() {
    createLicenseModal();
  }

  // =====================================================
  // PART 1: DETECTION BYPASS
  // =====================================================

  const originalAddEventListener = window.addEventListener;
  const originalDocumentAddEventListener = document.addEventListener;
  const originalEventTargetAddEventListener = EventTarget
    ? EventTarget.prototype.addEventListener
    : null;

  const blockedEvents = [
    "blur", "focus", "visibilitychange", "focusin", "focusout",
    "resize", "fullscreenchange", "fullscreenerror", "contextmenu",
  ];

  Object.defineProperty(document, "hidden", { get: () => false, configurable: false });
  Object.defineProperty(document, "visibilityState", { get: () => "visible", configurable: false });
  Object.defineProperty(document, "onvisibilitychange", { get: () => null, set: () => {}, configurable: false });
  Object.defineProperty(window, "onfocus", { get: () => () => {}, set: () => {}, configurable: false });
  Object.defineProperty(window, "onblur", { get: () => () => {}, set: () => {}, configurable: false });
  Object.defineProperty(window, "onresize", { get: () => () => {}, set: () => {}, configurable: false });

  let mockWidth = window.innerWidth;
  let mockHeight = window.innerHeight;

  Object.defineProperty(window, "innerWidth", { get: () => mockWidth, configurable: true });
  Object.defineProperty(window, "innerHeight", { get: () => mockHeight, configurable: true });
  Object.defineProperty(window, "outerWidth", { get: () => mockWidth, configurable: true });
  Object.defineProperty(window, "outerHeight", { get: () => mockHeight, configurable: true });
  Object.defineProperty(screen, "width", { get: () => 1920, configurable: true });
  Object.defineProperty(screen, "height", { get: () => 1080, configurable: true });
  Object.defineProperty(screen, "availWidth", { get: () => 1920, configurable: true });
  Object.defineProperty(screen, "availHeight", { get: () => 1040, configurable: true });

  window.setMockDimensions = (w, h) => {
    mockWidth = w; mockHeight = h;
  };

  Object.defineProperty(document, "fullscreenElement", { get: () => document.createElement("div"), configurable: false });
  Object.defineProperty(document, "fullscreenEnabled", { get: () => false, configurable: false });
  Object.defineProperty(document, "onfullscreenchange", { get: () => () => {}, set: () => {}, configurable: false });
  Object.defineProperty(document, "onfullscreenerror", { get: () => () => {}, set: () => {}, configurable: false });

  Element.prototype.requestFullscreen = () => Promise.reject(new Error("Blocked"));
  document.exitFullscreen = () => Promise.resolve();

  ["webkit", "moz", "ms"].forEach((pfx) => {
    const req = pfx + (pfx === "ms" ? "RequestFullscreen" : "RequestFullScreen");
    const exit = pfx + (pfx === "ms" ? "ExitFullscreen" : "ExitFullScreen");
    if (Element.prototype[req]) Element.prototype[req] = () => Promise.reject();
    if (document[exit]) document[exit] = () => Promise.resolve();
  });

  Object.defineProperty(document, "oncontextmenu", { get: () => () => {}, set: () => {}, configurable: false });
  Object.defineProperty(window, "oncontextmenu", { get: () => () => {}, set: () => {}, configurable: false });

  window.addEventListener = function (type, listener, options) {
    if (blockedEvents.indexOf(type) !== -1) return;
    return originalAddEventListener.call(this, type, listener, options);
  };
  document.addEventListener = function (type, listener, options) {
    if (blockedEvents.indexOf(type) !== -1) return;
    return originalDocumentAddEventListener.call(this, type, listener, options);
  };
  if (EventTarget && EventTarget.prototype && originalEventTargetAddEventListener) {
    EventTarget.prototype.addEventListener = function (type, listener, options) {
      if (blockedEvents.indexOf(type) !== -1) return;
      return originalEventTargetAddEventListener.call(this, type, listener, options);
    };
  }

  console.log("[Bypass] Detection bypass loaded!");

  // =====================================================
  // PART 2: MAIN GUI
  // =====================================================

  const existingFrame = document.getElementById("quizizz-hack-frame");
  if (existingFrame) existingFrame.remove();
  const existingBtn = document.getElementById("quizizz-hack-toggle");
  if (existingBtn) existingBtn.remove();

  let cachedData = null;
  let isMinimized = false;
  let currentGameType = "quizizz";

  function createFrame() {
    const container = document.createElement("div");
    container.id = "quizizz-hack-frame";
    const isMobile = window.innerWidth <= 768;

    Object.assign(container.style, {
      position: "fixed",
      top: isMobile ? "10px" : "50px",
      right: isMobile ? "10px" : "50px",
      left: isMobile ? "10px" : "auto",
      width: isMobile ? "calc(100% - 20px)" : "360px",
      maxHeight: isMobile ? "70vh" : "500px",
      height: isMobile ? "auto" : "500px",
      backgroundColor: "#fff",
      borderRadius: isMobile ? "8px" : "12px",
      border: "2px solid #fbbf24",
      boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
      zIndex: "999999",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      fontFamily: "Inter, system-ui, sans-serif",
    });

    // ─── Header ───────────────────────────────────────────────
    const header = document.createElement("div");
    Object.assign(header.style, {
      height: isMobile ? "40px" : "44px",
      minHeight: isMobile ? "40px" : "44px",
      backgroundColor: "#4b4bff",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: isMobile ? "0 8px" : "0 10px",
      cursor: "move",
      userSelect: "none",
      flexShrink: "0",
    });

    const title = document.createElement("span");
    title.textContent = "DitHack!";
    title.style.cssText = `
      font-size: ${isMobile ? "14px" : "16px"};
      flex: 1;
      font-weight: bold;
      pointer-events: none;
    `;
    header.appendChild(title);

    const controls = document.createElement("div");
    controls.style.cssText = "display:flex; gap:5px; align-items:center;";

    // ── Tombol Logout (fa-arrow-right-from-bracket) ────────────

    const fa = document.createElement("link");
    fa.rel = "stylesheet";
    fa.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css";

    document.head.appendChild(fa);

    const logoutBtn = document.createElement("button");
    logoutBtn.id = "dithack-logout-btn";
    logoutBtn.title = "Logout";
    logoutBtn.innerHTML = '<i class="fa-solid fa-arrow-right-from-bracket"></i>';
    logoutBtn.style.cssText = `
      cursor: pointer !important;
      padding: 0 8px !important;
      height: ${isMobile ? "28px" : "30px"} !important;
      background: rgba(239,68,68,0.18) !important;
      border: 1px solid rgba(239,68,68,0.4) !important;
      border-radius: 6px !important;
      color: #fca5a5 !important;
      font-size: ${isMobile ? "12px" : "12px"} !important;
      display: flex !important; align-items: center !important;
      justify-content: center !important;
      transition: background 0.15s, border-color 0.15s !important;
      flex-shrink: 0 !important;
    `;
    logoutBtn.onmouseenter = () => {
  logoutBtn.style.background = "rgba(239,68,68,0.32)";
  logoutBtn.style.borderColor = "rgba(239,68,68,0.65)";
};

logoutBtn.onmouseleave = () => {
  logoutBtn.style.background = "rgba(239,68,68,0.18)";
  logoutBtn.style.borderColor = "rgba(239,68,68,0.4)";
};
    logoutBtn.onclick = (e) => {
      e.stopPropagation();
      showLogoutConfirm();
    };

    // ── Tombol Minimize ────────────────────────────────────────
    const minimizeBtn = document.createElement("span");
    minimizeBtn.textContent = "—";
    minimizeBtn.style.cssText = `
      cursor: pointer; font-weight: bold;
      font-size: ${isMobile ? "18px" : "14px"};
      padding: 4px 7px;
    `;

    // ── Tombol Hide (×) ────────────────────────────────────────
    const hideBtn = document.createElement("span");
    hideBtn.textContent = "✕";
    hideBtn.style.cssText = `
      cursor: pointer; padding: 5px 9px;
      background: rgba(255,255,255,0.18); border-radius: 6px;
      font-size: ${isMobile ? "14px" : "12px"};
    `;

    controls.appendChild(logoutBtn);
    controls.appendChild(minimizeBtn);
    controls.appendChild(hideBtn);
    header.appendChild(controls);

    // ─── Content area ──────────────────────────────────────────
    const content = document.createElement("div");
    content.id = "quizizz-content";
    Object.assign(content.style, {
      flex: "1",
      overflowY: "auto",
      padding: isMobile ? "8px" : "12px",
      backgroundColor: "#f9fafb",
      minHeight: "200px",
    });

    const searchWrap = document.createElement("div");
    Object.assign(searchWrap.style, {
      position: "sticky",
      top: "0",
      display: "flex",
      alignItems: "stretch",
      width: "100%",
      backgroundColor: "#f9fafb",
      marginBottom: isMobile ? "8px" : "12px",
      height: "40px",
    });

    const searchBar = document.createElement("input");
    searchBar.type = "text";
    searchBar.placeholder = "Cari soal...";
    searchBar.style.cssText = `
      flex: 1 !important; padding: 8px 12px !important;
      border-radius: 8px 0 0 8px !important;
      border: 1px solid #ccc !important; border-right: none !important;
      font-size: 14px !important; height: 40px !important;
      box-sizing: border-box !important; outline: none !important; margin: 0 !important;
    `;

    const clearBtn = document.createElement("button");
    clearBtn.textContent = "✕";
    clearBtn.style.cssText = `
      padding: 0 12px !important; background: #e5e7eb !important;
      border: 1px solid #ccc !important; border-left: none !important;
      border-radius: 0 8px 8px 0 !important; cursor: pointer !important;
      width: 40px !important; height: 40px !important; font-size: 14px !important;
      box-sizing: border-box !important; margin: 0 !important;
      display: flex !important; align-items: center !important; justify-content: center !important;
    `;

    searchWrap.appendChild(searchBar);
    searchWrap.appendChild(clearBtn);

    const resultsWrap = document.createElement("div");
    resultsWrap.id = "quizizz-results";
    resultsWrap.style.cssText = `
      display: flex; flex-direction: column; gap: ${isMobile ? "6px" : "8px"};
    `;

    content.appendChild(searchWrap);
    content.appendChild(resultsWrap);
    container.appendChild(header);
    container.appendChild(content);

    // ─── Resize handle ─────────────────────────────────────────
    const resizeHandle = document.createElement("div");
    Object.assign(resizeHandle.style, {
      position: "absolute",
      bottom: "0",
      right: "0",
      width: isMobile ? "20px" : "15px",
      height: isMobile ? "20px" : "15px",
      cursor: "se-resize",
      background: "linear-gradient(135deg, transparent 50%, #4b4bff 50%)",
      borderBottomRightRadius: isMobile ? "8px" : "12px",
    });
    container.appendChild(resizeHandle);
    document.body.appendChild(container);

    return { container, header, content, searchBar, clearBtn, resultsWrap, minimizeBtn, hideBtn, resizeHandle };
  }

  function createToggleButton() {
    const btn = document.createElement("button");
    btn.id = "quizizz-hack-toggle";
    const img = document.createElement("img");
    img.src = "https://dithack.vercel.app/frontend/src/ico/icodh.png";
    img.alt = "DitHack";
    img.style.cssText = `
      width: 42px !important; height: 42px !important;
      object-fit: contain !important; pointer-events: none !important;
    `;
    btn.appendChild(img);
    btn.style.cssText = `
      position: fixed !important; bottom: 20px !important; left: 20px !important;
      padding: 0 !important; background: transparent !important; border: none !important;
      border-radius: 50% !important; cursor: pointer !important;
      z-index: 999998 !important; opacity: 0 !important;
      transition: opacity 0.3s ease, transform 0.2s ease !important;
      width: 50px !important; height: 50px !important;
      display: flex !important; align-items: center !important; justify-content: center !important;
      box-sizing: border-box !important; box-shadow: none !important;
    `;
    btn.addEventListener("touchstart", () => { btn.style.transform = "scale(0.95)"; });
    btn.addEventListener("touchend", () => { btn.style.transform = "scale(1)"; });
    btn.onclick = () => {
      const frame = document.getElementById("quizizz-hack-frame");
      if (frame) { frame.style.display = "flex"; btn.style.opacity = "0"; }
    };
    document.body.appendChild(btn);
    return btn;
  }

  // =====================================================
  // FETCH (kirim x-device-id di setiap request)
  // =====================================================

  async function fetchAnswers(pin) {
    try {
      const res = await fetch(
        `https://api-dithack.up.railway.app/quizizz?pin=${encodeURIComponent(pin)}`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("auth"),
            "x-device-id": DEVICE_ID,
          },
        },
      );
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      console.error("Error fetching answers:", e);
      return null;
    }
  }

  async function fetchKahootAnswers(link) {
    try {
      const res = await fetch(
        `https://api-dithack.up.railway.app/kahoot?link=${encodeURIComponent(link)}`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("auth"),
            "x-device-id": DEVICE_ID,
          },
        },
      );
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || (data.answers && data.answers.length === 0)) return null;
      return data;
    } catch (e) {
      console.error("Error fetching Kahoot answers:", e);
      return null;
    }
  }

  // =====================================================
  // DATA NORMALIZER
  // =====================================================

  function normalizeAnswers(raw) {
    if (!raw) return null;

    if (raw.success !== undefined && Array.isArray(raw.answers)) {
      return raw.answers.map((item) => {
        const questionText = item.question || "";
        let questionMedia = null;
        if (Array.isArray(item.media) && item.media.length > 0) {
          const m = item.media.find((x) => x && x.url);
          if (m) questionMedia = m.url;
        } else if (item.media && item.media.url) {
          questionMedia = item.media.url;
        }
        const correctIndices = Array.isArray(item.answer) ? item.answer : [item.answer];
        const isBlank = item.type === "BLANK" || item.ignoreAnswers;
        let correctAnswers = [];
        if (isBlank) {
          correctAnswers = (item.options || []).map((opt) => ({
            text: opt.text || "",
            mediaUrl: _extractOptMedia(opt),
          }));
        } else {
          correctAnswers = correctIndices
            .map((idx) => {
              const opt = item.options && item.options[idx];
              if (!opt) return null;
              return { text: opt.text || "", mediaUrl: _extractOptMedia(opt) };
            })
            .filter(Boolean);
        }
        return {
          question: questionText, questionMedia,
          answers: correctAnswers, type: item.type || "MCQ",
          layout: item.layout || null,
          multiAnswer: correctIndices.length > 1, isBlank,
        };
      });
    }

    let legacyArr = null;
    if (raw.data && raw.data.answers) legacyArr = raw.data.answers;
    else if (Array.isArray(raw.data)) legacyArr = raw.data;
    else if (Array.isArray(raw.answers)) legacyArr = raw.answers;
    else if (Array.isArray(raw)) legacyArr = raw;

    if (legacyArr) {
      return legacyArr.map((item) => {
        const questionText =
          (item.question &&
            (item.question.text ||
              (item.question.structure && item.question.structure.text))) || "";
        let questionMedia = null;
        if (item.question && item.question.image) {
          questionMedia = item.question.image;
        } else if (item.question && item.question.media) {
          const m = Array.isArray(item.question.media)
            ? item.question.media.find((x) => x && x.url)
            : item.question.media;
          if (m && m.url) questionMedia = m.url;
        } else if (item.question && item.question.structure && item.question.structure.media) {
          const m = item.question.structure.media;
          if (m && m.url) questionMedia = m.url;
        }
        const correctAnswers = (item.answers || []).map((a) => ({
          text: a.text || "", mediaUrl: _extractOptMedia(a),
        }));
        return { question: questionText, questionMedia, answers: correctAnswers, type: "MCQ", isBlank: false };
      });
    }
    return null;
  }

  function _extractOptMedia(opt) {
    if (!opt) return null;
    if (opt.image && typeof opt.image === "string") return opt.image;
    if (opt.media) {
      if (typeof opt.media === "string") return opt.media;
      if (opt.media.url) return opt.media.url;
      if (Array.isArray(opt.media)) {
        const m = opt.media.find((x) => x && x.url);
        if (m) return m.url;
      }
    }
    return null;
  }

  // =====================================================
  // RENDER
  // =====================================================

  function sanitizeMathHTML(html) {
    if (!html) return "";
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    tmp.querySelectorAll('script[type="math/tex"], script[type="math/asciimath"]').forEach((s) => s.remove());
    tmp.querySelectorAll("blank").forEach((b) => {
      let prev = b.previousSibling;
      while (prev) {
        const toRemove = prev; prev = prev.previousSibling;
        if (toRemove.nodeName === "BR" ||
            (toRemove.nodeType === Node.TEXT_NODE && toRemove.textContent.trim() === "")) {
          toRemove.remove();
        } else { break; }
      }
      b.remove();
    });
    tmp.querySelectorAll(".katex-mathml").forEach((el) => el.remove());
    tmp.querySelectorAll(".hide-tail").forEach((el) => {
      el.style.overflow = "hidden"; el.style.display = "inline-block";
    });
    tmp.querySelectorAll(".katex-display").forEach((el) => {
      el.style.display = "inline-block";
      el.style.margin = "0 0.1em";
      el.style.verticalAlign = "middle";
    });
    return tmp.innerHTML;
  }

  function renderNormalizedCards(normalizedAnswers, searchTerm = "", accentColor = "#4b4bff") {
    const resultsWrap = document.getElementById("quizizz-results");
    if (!resultsWrap) return;
    resultsWrap.innerHTML = "";

    if (!normalizedAnswers || normalizedAnswers.length === 0) {
      resultsWrap.innerHTML = '<div style="text-align:center;color:#666;padding:20px;">Belum ada data jawaban</div>';
      return;
    }

    let filtered = normalizedAnswers;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = normalizedAnswers.filter((item) => {
        const q = item.question.replace(/<[^>]*>/g, "").toLowerCase();
        const a = item.answers.map((x) => x.text).join(" ").toLowerCase();
        return q.includes(term) || a.includes(term);
      });
    }

    if (filtered.length === 0) {
      resultsWrap.innerHTML = '<div style="text-align:center;color:#666;padding:20px;">Tidak ada hasil pencarian</div>';
      return;
    }

    filtered.forEach((item, index) => {
      const card = document.createElement("div");
      card.style.cssText = `
        background:white; border-radius:8px; padding:12px;
        box-shadow:0 2px 4px rgba(0,0,0,0.1);
        border-left:4px solid ${accentColor};
        margin-bottom:8px; overflow:hidden;
        box-sizing:border-box; width:100%;
      `;

      let typeBadge = "";
      if (item.type === "MSQ") {
        typeBadge = `<span style="background:#fef3c7;color:#d97706;font-size:10px;padding:1px 5px;border-radius:4px;margin-left:4px;font-weight:bold;">MULTI</span>`;
      } else if (item.type === "BLANK") {
        typeBadge = `<span style="background:#ede9fe;color:#7c3aed;font-size:10px;padding:1px 5px;border-radius:4px;margin-left:4px;font-weight:bold;">ISIAN</span>`;
      } else if (item.layout === "TRUE_FALSE" || item.type === "true_false") {
        typeBadge = `<span style="background:#dbeafe;color:#1d4ed8;font-size:10px;padding:1px 5px;border-radius:4px;margin-left:4px;font-weight:bold;">B/S</span>`;
      } else if (item.type === "quiz" && item.multiAnswer) {
        typeBadge = `<span style="background:#fef3c7;color:#d97706;font-size:10px;padding:1px 5px;border-radius:4px;margin-left:4px;font-weight:bold;">MULTI</span>`;
      }

      const questionImageHTML = item.questionMedia
        ? `<img src="${item.questionMedia}" style="max-width:100%;border-radius:8px;margin-top:8px;display:block;" onerror="this.style.display='none'">`
        : "";

      let answersHTML = "";
      item.answers.forEach((ans) => {
        let inner = "";
        if (ans.mediaUrl) {
          inner += `<img src="${ans.mediaUrl}" style="width:100%;height:auto;max-height:160px;object-fit:contain;border-radius:6px;margin-bottom:4px;display:block;box-sizing:border-box;" onerror="this.style.display='none'">`;
        }
        if (ans.text) inner += `<div>${sanitizeMathHTML(ans.text)}</div>`;
        if (inner) {
          answersHTML += `<div style="border:2px solid #22c55e;border-radius:8px;padding:8px 10px;background:#f0fdf4;margin-bottom:6px;font-size:13px;color:#10b981;font-weight:bold;word-wrap:break-word;overflow-wrap:break-word;box-sizing:border-box;overflow:hidden;">${inner}</div>`;
        }
      });

      if (!answersHTML) {
        answersHTML = `<div style="color:#999;font-size:12px;font-style:italic;">Tidak ada jawaban tersedia</div>`;
      }

      card.innerHTML = `
        <div style="font-size:14px;font-weight:600;color:#111;margin-bottom:8px;word-wrap:break-word;overflow-wrap:break-word;overflow:hidden;">
          <span style="background:#e5e7eb;padding:2px 6px;border-radius:4px;margin-right:5px;font-size:12px;">${index + 1}</span>
          ${typeBadge}
          <span class="dithack-nomath">${sanitizeMathHTML(item.question)}</span>
          ${questionImageHTML}
        </div>
        <div style="margin-top:8px;overflow:hidden;">
          <span class="math-answer dithack-nomath">${answersHTML}</span>
        </div>
      `;

      resultsWrap.appendChild(card);

      if (!document.getElementById("dithack-katex-css")) {
        const link = document.createElement("link");
        link.id = "dithack-katex-css";
        link.rel = "stylesheet";
        link.href = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css";
        document.head.appendChild(link);
      }

      if (!document.getElementById("dithack-math-fix-style")) {
        const style = document.createElement("style");
        style.id = "dithack-math-fix-style";
        style.textContent = `
          #quizizz-hack-frame .katex-mathml { display: none !important; }
          #quizizz-hack-frame .katex-display { display: inline-block !important; margin: 0 0.15em !important; vertical-align: middle !important; max-width: 100% !important; overflow: hidden !important; }
          #quizizz-hack-frame .hide-tail { overflow: hidden !important; display: inline-block !important; }
          #quizizz-hack-frame .katex svg { max-width: 100% !important; width: auto !important; }
          #quizizz-hack-frame .katex { max-width: 100% !important; }
        `;
        document.head.appendChild(style);
      }
    });
  }

  function renderCards(searchTerm = "") {
    renderNormalizedCards(normalizeAnswers(cachedData), searchTerm, "#4b4bff");
  }
  function renderKahootCards(searchTerm = "") {
    renderNormalizedCards(normalizeAnswers(cachedData), searchTerm, "#ff6b35");
  }

  // =====================================================
  // GAME TYPE SELECTOR
  // =====================================================

  function createGameTypeSelector(container) {
    const gameTypeSelector = document.createElement("div");
    gameTypeSelector.style.cssText = "display:flex;gap:8px;margin-bottom:12px;justify-content:center;";

    const quizizzBtn = document.createElement("button");
    quizizzBtn.textContent = "Wayground";
    quizizzBtn.dataset.type = "quizizz";
    quizizzBtn.style.cssText = "flex:1;padding:10px;background:#4b4bff;color:white;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:bold;";

    const kahootBtn = document.createElement("button");
    kahootBtn.textContent = "Kahoot";
    kahootBtn.dataset.type = "kahoot";
    kahootBtn.style.cssText = "flex:1;padding:10px;background:#ccc;color:#333;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:bold;";

    gameTypeSelector.appendChild(quizizzBtn);
    gameTypeSelector.appendChild(kahootBtn);

    function updateGameTypeButtons(type) {
      currentGameType = type;
      if (type === "quizizz") {
        quizizzBtn.style.background = "#4b4bff"; quizizzBtn.style.color = "white";
        kahootBtn.style.background = "#ccc"; kahootBtn.style.color = "#333";
        pinInput.placeholder = "Kode Game Wayground";
      } else {
        kahootBtn.style.background = "#ff6b35"; kahootBtn.style.color = "white";
        quizizzBtn.style.background = "#ccc"; quizizzBtn.style.color = "#333";
        pinInput.placeholder = "QuizID Kahoot";
      }
    }

    quizizzBtn.onclick = () => updateGameTypeButtons("quizizz");
    kahootBtn.onclick = () => updateGameTypeButtons("kahoot");

    const pinInput = document.createElement("input");
    pinInput.type = "text";
    pinInput.id = "quizizz-pin-input";
    pinInput.placeholder = "Kode Game Wayground";
    pinInput.style.cssText = "width:80%;padding:10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;font-size:14px;";

    const fetchBtn = document.createElement("button");
    fetchBtn.id = "quizizz-fetch-btn";
    fetchBtn.textContent = "Ambil Jawaban";
    fetchBtn.style.cssText = "width:80%;padding:10px;background:#4b4bff;color:white;border:none;border-radius:8px;cursor:pointer;font-size:14px;";

    fetchBtn.onclick = async () => {
      const val = pinInput.value.trim();
      if (!val) return;
      const resultsEl = document.getElementById("quizizz-results");
      resultsEl.innerHTML = '<div style="text-align:center;color:#666;padding:20px;">Memuat data...</div>';

      if (currentGameType === "quizizz") {
        cachedData = await fetchAnswers(val);
        const norm = normalizeAnswers(cachedData);
        norm && norm.length > 0
          ? renderNormalizedCards(norm, "", "#4b4bff")
          : (resultsEl.innerHTML = '<div style="text-align:center;color:#ef4444;padding:20px;">Gagal mengambil data</div>');
      } else {
        cachedData = await fetchKahootAnswers(val);
        const norm = normalizeAnswers(cachedData);
        norm && norm.length > 0
          ? renderNormalizedCards(norm, "", "#ff6b35")
          : (resultsEl.innerHTML = '<div style="text-align:center;color:#ef4444;padding:20px;">Gagal mengambil data</div>');
      }
    };

    return { gameTypeSelector, pinInput, fetchBtn };
  }

  // =====================================================
  // MAIN APP INIT
  // =====================================================

  async function initMainApp() {
    const { container, header, content, searchBar, clearBtn, resultsWrap, minimizeBtn, hideBtn, resizeHandle } = createFrame();
    createToggleButton();

    let pin = "";
    const currentDomain = window.location.hostname;
    const isQuizizz = currentDomain.includes("quizizz");
    const urlParams = new URLSearchParams(window.location.search);
    const urlPin = urlParams.get("pin") || urlParams.get("gamePin");

    if (urlPin && isQuizizz) {
      pin = urlPin;
    } else if (isQuizizz) {
      const pinElement = document.querySelector('[data-pin], .game-pin, [class*="pin"]');
      if (pinElement) pin = pinElement.textContent || pinElement.getAttribute("data-pin") || "";
    }

    if (!pin || pin.length < 4) {
      const inputWrap = document.createElement("div");
      inputWrap.style.cssText = "padding:20px;text-align:center;";
      const { gameTypeSelector, pinInput, fetchBtn } = createGameTypeSelector(inputWrap);
      inputWrap.appendChild(gameTypeSelector);
      inputWrap.appendChild(pinInput);
      inputWrap.appendChild(fetchBtn);
      resultsWrap.appendChild(inputWrap);
    } else {
      const resultsEl = document.getElementById("quizizz-results");
      resultsEl.innerHTML = '<div style="text-align:center;color:#666;padding:20px;">Memuat data...</div>';
      cachedData = await fetchAnswers(pin);
      const norm = normalizeAnswers(cachedData);
      if (norm && norm.length > 0) {
        renderNormalizedCards(norm, "", "#4b4bff");
      } else {
        resultsWrap.innerHTML = '<div style="text-align:center;color:#ef4444;padding:20px;">Gagal mengambil data. Coba masukkan PIN manual.</div>';
        const inputWrap = document.createElement("div");
        inputWrap.style.cssText = "padding:20px;text-align:center;margin-top:10px;";
        const { gameTypeSelector, pinInput, fetchBtn } = createGameTypeSelector(inputWrap);
        inputWrap.appendChild(gameTypeSelector);
        inputWrap.appendChild(pinInput);
        inputWrap.appendChild(fetchBtn);
        resultsWrap.appendChild(inputWrap);
      }
    }

    // Search
    searchBar.addEventListener("input", function () {
      if (!cachedData) return;
      currentGameType === "kahoot" ? renderKahootCards(this.value) : renderCards(this.value);
    });

    // Clear
    clearBtn.addEventListener("click", function () {
      searchBar.value = "";
      if (!cachedData) return;
      currentGameType === "kahoot" ? renderKahootCards() : renderCards();
    });

    // Minimize
    minimizeBtn.onclick = function () {
      isMinimized = !isMinimized;
      const isMobile = window.innerWidth <= 768;
      if (isMinimized) {
        content.style.display = "none";
        container.style.height = isMobile ? "40px" : "44px";
        minimizeBtn.textContent = "▢";
      } else {
        content.style.display = "block";
        container.style.height = isMobile ? "auto" : "500px";
        container.style.maxHeight = isMobile ? "70vh" : "500px";
        minimizeBtn.textContent = "—";
      }
    };

    // Hide
    hideBtn.onclick = function () {
      container.style.display = "none";
      const toggleBtn = document.getElementById("quizizz-hack-toggle");
      if (toggleBtn) toggleBtn.style.opacity = "0.1";
    };

    // ── Drag mouse ──────────────────────────────────────────────
    let isDragging = false, dragOffX, dragOffY;

    header.addEventListener("mousedown", function (e) {
      // Jangan drag kalau klik tombol
      if (e.target.closest("button") || e.target.tagName === "I") return;
      isDragging = true;
      dragOffX = e.clientX - container.offsetLeft;
      dragOffY = e.clientY - container.offsetTop;
      document.body.style.userSelect = "none";
    });
    document.addEventListener("mousemove", function (e) {
      if (!isDragging) return;
      container.style.left = e.clientX - dragOffX + "px";
      container.style.top = e.clientY - dragOffY + "px";
      container.style.right = "auto";
    });
    document.addEventListener("mouseup", function () {
      isDragging = false;
      document.body.style.userSelect = "auto";
    });

    // ── Drag touch ──────────────────────────────────────────────
    header.addEventListener("touchstart", function (e) {
      if (e.target.closest("button") || e.target.tagName === "I") return;
      const t = e.touches[0];
      isDragging = true;
      dragOffX = t.clientX - container.offsetLeft;
      dragOffY = t.clientY - container.offsetTop;
    }, { passive: false });
    document.addEventListener("touchmove", function (e) {
      if (!isDragging) return;
      e.preventDefault();
      const t = e.touches[0];
      container.style.left = t.clientX - dragOffX + "px";
      container.style.top = t.clientY - dragOffY + "px";
      container.style.right = "auto";
    }, { passive: false });
    document.addEventListener("touchend", () => { isDragging = false; });

    // ── Resize mouse ────────────────────────────────────────────
    let isResizing = false, rStartX, rStartY, rStartW, rStartH;
    resizeHandle.addEventListener("mousedown", function (e) {
      e.preventDefault(); e.stopPropagation();
      isResizing = true;
      rStartX = e.clientX; rStartY = e.clientY;
      rStartW = container.offsetWidth; rStartH = container.offsetHeight;
      document.body.style.userSelect = "none";
    });
    document.addEventListener("mousemove", function (e) {
      if (!isResizing) return;
      container.style.width = Math.max(200, rStartW + (e.clientX - rStartX)) + "px";
      container.style.height = Math.max(200, rStartH + (e.clientY - rStartY)) + "px";
      container.style.maxHeight = "none";
    });
    document.addEventListener("mouseup", function () {
      isResizing = false;
      document.body.style.userSelect = "auto";
    });

    // ── Resize touch ────────────────────────────────────────────
    resizeHandle.addEventListener("touchstart", function (e) {
      e.preventDefault(); e.stopPropagation();
      const t = e.touches[0];
      isResizing = true;
      rStartX = t.clientX; rStartY = t.clientY;
      rStartW = container.offsetWidth; rStartH = container.offsetHeight;
    }, { passive: false });
    document.addEventListener("touchmove", function (e) {
      if (!isResizing) return;
      e.preventDefault();
      const t = e.touches[0];
      container.style.width = Math.max(200, rStartW + (t.clientX - rStartX)) + "px";
      container.style.height = Math.max(200, rStartH + (t.clientY - rStartY)) + "px";
      container.style.maxHeight = "none";
    }, { passive: false });
    document.addEventListener("touchend", () => { isResizing = false; });
  }

  // =====================================================
  // ENTRY POINT
  // =====================================================

  checkLicense();
  console.log("DitHack loaded!");
})();