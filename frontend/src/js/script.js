const a0_0x550970 = a0_0x5a20;
(function (_0x284a20, _0x4c4934) {
  const _0x1a74f9 = a0_0x5a20,
    _0x5a484a = _0x284a20();
  while (!![]) {
    try {
      const _0x11140f =
        -parseInt(_0x1a74f9(0x166)) / 0x1 +
        parseInt(_0x1a74f9(0x1b2)) / 0x2 +
        (-parseInt(_0x1a74f9(0x163)) / 0x3) *
          (parseInt(_0x1a74f9(0x18a)) / 0x4) +
        (-parseInt(_0x1a74f9(0x18e)) / 0x5) *
          (-parseInt(_0x1a74f9(0x15d)) / 0x6) +
        (parseInt(_0x1a74f9(0x157)) / 0x7) *
          (parseInt(_0x1a74f9(0x188)) / 0x8) +
        parseInt(_0x1a74f9(0x19c)) / 0x9 +
        (parseInt(_0x1a74f9(0x1a2)) / 0xa) * (parseInt(_0x1a74f9(0x170)) / 0xb);
      if (_0x11140f === _0x4c4934) break;
      else _0x5a484a["push"](_0x5a484a["shift"]());
    } catch (_0x378ca5) {
      _0x5a484a["push"](_0x5a484a["shift"]());
    }
  }
})(a0_0x19c4, 0xb0656);
const routes = {
  "#home": a0_0x550970(0x18b),
  "#install": a0_0x550970(0x1a3),
  "#pricing": a0_0x550970(0x18b),
  "#tokencoy": "page-token",
  "#warnings": a0_0x550970(0x1a3),
  "#qna": a0_0x550970(0x1a3),
  "#contact": a0_0x550970(0x18b),
  "#tutorial": a0_0x550970(0x1a3),
};
let currentPageId = null;
function handleRoute() {
  const _0xb4df7f = a0_0x550970,
    _0x261e3 = window[_0xb4df7f(0x1a9)][_0xb4df7f(0x158)] || _0xb4df7f(0x1ab),
    _0x349edc = routes[_0x261e3],
    _0x180faf = document[_0xb4df7f(0x1b1)](_0xb4df7f(0x16b)),
    _0x548d41 = document[_0xb4df7f(0x1a0)](_0x349edc),
    _0x1e9d13 = _0x180faf && _0x180faf["id"] === _0x349edc;
  document[_0xb4df7f(0x165)](_0xb4df7f(0x1b4))["forEach"]((_0x476edd) => {
    const _0x196245 = _0xb4df7f;
    _0x476edd[_0x196245(0x161)][_0x196245(0x194)](_0x196245(0x16e));
  });
  if (_0x548d41)
    _0x548d41[_0xb4df7f(0x161)][_0xb4df7f(0x176)](_0xb4df7f(0x16e));
  const _0x1e858c = document["querySelector"](_0x261e3);
  (_0x1e858c &&
    requestAnimationFrame(() => {
      scrollToSection(_0x1e858c, _0x1e9d13);
    }),
    (currentPageId = _0x349edc));
}
function a0_0x5a20(_0xc8b8e1, _0x3a9991) {
  _0xc8b8e1 = _0xc8b8e1 - 0x156;
  const _0x19c4ac = a0_0x19c4();
  let _0x5a2005 = _0x19c4ac[_0xc8b8e1];
  return _0x5a2005;
}
function scrollToSection(_0x228f9d, _0x49450c = !![]) {
  const _0x2452e7 = a0_0x550970,
    _0x1af1f7 = _0x228f9d[_0x2452e7(0x15f)]()["top"] + window["scrollY"] - 0x50;
  (!_0x49450c &&
    (document[_0x2452e7(0x162)][_0x2452e7(0x178)]["scrollBehavior"] =
      _0x2452e7(0x197)),
    window[_0x2452e7(0x193)]({
      top: _0x1af1f7,
      behavior: _0x49450c ? "smooth" : _0x2452e7(0x197),
    }),
    !_0x49450c &&
      setTimeout(() => {
        const _0x5dfef7 = _0x2452e7;
        document[_0x5dfef7(0x162)][_0x5dfef7(0x178)][_0x5dfef7(0x156)] =
          _0x5dfef7(0x164);
      }, 0x32));
}
(window[a0_0x550970(0x199)](a0_0x550970(0x19b), handleRoute),
  window["addEventListener"](a0_0x550970(0x172), handleRoute));
function copyScript() {
  const _0x290a41 = a0_0x550970,
    _0x4a8fce = document[_0x290a41(0x1a0)](_0x290a41(0x19f))["textContent"],
    _0x3297d2 = document[_0x290a41(0x1a0)](_0x290a41(0x18f)),
    _0x5d7006 = _0x3297d2[_0x290a41(0x1b1)](_0x290a41(0x15a)),
    _0x2d81fb = _0x3297d2[_0x290a41(0x1b1)](_0x290a41(0x1a7));
  navigator[_0x290a41(0x175)]
    ["writeText"](_0x4a8fce)
    [_0x290a41(0x183)](() => {
      const _0x13d87a = _0x290a41;
      ((_0x5d7006[_0x13d87a(0x1a4)] = _0x13d87a(0x184)),
        _0x3297d2["classList"][_0x13d87a(0x176)](_0x13d87a(0x1ad)),
        setTimeout(() => {
          const _0x129be1 = _0x13d87a;
          ((_0x5d7006["textContent"] = "Salin\x20Script"),
            (_0x2d81fb[_0x129be1(0x19d)] = _0x129be1(0x16d)),
            _0x3297d2["classList"][_0x129be1(0x194)](_0x129be1(0x1ad)));
        }, 0x7d0));
    })
    [_0x290a41(0x1aa)](() => {
      const _0xd01d1b = _0x290a41;
      ((_0x5d7006[_0xd01d1b(0x1a4)] = "Gagal!"),
        _0x3297d2["classList"][_0xd01d1b(0x176)](_0xd01d1b(0x173)),
        setTimeout(() => {
          const _0x565e95 = _0xd01d1b;
          ((_0x5d7006[_0x565e95(0x1a4)] = _0x565e95(0x187)),
            (_0x2d81fb["innerHTML"] = _0x565e95(0x16d)),
            _0x3297d2[_0x565e95(0x161)][_0x565e95(0x194)](_0x565e95(0x173)));
        }, 0x7d0));
    });
}
window[a0_0x550970(0x199)](a0_0x550970(0x195), () => {
  const _0x3d7977 = a0_0x550970,
    _0x307224 = document[_0x3d7977(0x1b1)](_0x3d7977(0x1b3));
  _0x307224?.["classList"][_0x3d7977(0x1af)](
    _0x3d7977(0x18d),
    window[_0x3d7977(0x19a)] > 0x32,
  );
});
const navToggle = document[a0_0x550970(0x1b1)](a0_0x550970(0x17e)),
  navMenu = document[a0_0x550970(0x1b1)](".nav-menu");
(navToggle?.[a0_0x550970(0x199)](a0_0x550970(0x15c), () => {
  const _0x3dbb43 = a0_0x550970;
  (navToggle[_0x3dbb43(0x161)][_0x3dbb43(0x1af)](_0x3dbb43(0x16e)),
    navMenu?.[_0x3dbb43(0x161)][_0x3dbb43(0x1af)](_0x3dbb43(0x16e)));
}),
  document[a0_0x550970(0x165)](a0_0x550970(0x160))[a0_0x550970(0x18c)](
    (_0x87b35) => {
      const _0x1ad1e7 = a0_0x550970;
      _0x87b35[_0x1ad1e7(0x199)]("click", () => {
        const _0x44cf1a = _0x1ad1e7;
        (navToggle[_0x44cf1a(0x161)][_0x44cf1a(0x194)](_0x44cf1a(0x16e)),
          navMenu[_0x44cf1a(0x161)][_0x44cf1a(0x194)]("active"));
      });
    },
  ));
function a0_0x19c4() {
  const _0x47387d = [
    "page-install",
    "textContent",
    "disabled",
    "status\x20invalid",
    ".copy-icon",
    "❌\x20TIDAK\x20VALID",
    "location",
    "catch",
    "#home",
    "tokenInput",
    "copied",
    "<i\x20class=\x22fas\x20fa-exclamation-triangle\x22></i>\x20Gagal\x20mengambil\x20data,\x20silahkan\x20hubungi\x20admin...",
    "toggle",
    "<i\x20class=\x22fas\x20fa-times-circle\x22></i>\x20Token\x20sudah\x20expired",
    "querySelector",
    "574924XGhtPc",
    ".navbar",
    ".page",
    "key",
    "scrollBehavior",
    "14BmDclf",
    "hash",
    "statusMessage",
    ".copy-text",
    "target",
    "click",
    "1058598bRrrrR",
    "✅\x20AKTIF",
    "getBoundingClientRect",
    ".nav-link",
    "classList",
    "documentElement",
    "45BzBNzv",
    "smooth",
    "querySelectorAll",
    "679613awBFai",
    "id-ID",
    "trim",
    "Tidak\x20diketahui",
    "tokenForm",
    ".page.active",
    "tokenStatus",
    "<i\x20class=\x22fas\x20fa-copy\x22></i>",
    "active",
    "toLocaleDateString",
    "11bWYoyJ",
    "<i\x20class=\x22fas\x20fa-check-circle\x22></i>\x20Token\x20VALID!<br>Sisa\x20",
    "load",
    "error",
    "expired",
    "clipboard",
    "add",
    "status\x20loading",
    "style",
    "❌\x20TIDAK\x20AKTIF",
    "results",
    "ownerName",
    "code",
    "finally",
    ".nav-toggle",
    "N/A",
    "owner",
    "Enter",
    "https://dithack.vercel.app/xditt4gt.json",
    "then",
    "Tersalin!\x20✓",
    "Server\x20error",
    "<span\x20class=\x22spinner\x22></span>\x20Memeriksa...",
    "Salin\x20Script",
    "609584umYjRF",
    "<i\x20class=\x22fas\x20fa-search\x22></i>\x20Cek\x20Token",
    "360408JVKtlZ",
    "page-home",
    "forEach",
    "scrolled",
    "15IdcJdf",
    "copyBtn",
    "2020-01-01",
    "Memeriksa\x20token...",
    "className",
    "scrollTo",
    "remove",
    "scroll",
    "preventDefault",
    "auto",
    "show",
    "addEventListener",
    "scrollY",
    "hashchange",
    "7592265cZdhyv",
    "innerHTML",
    "json",
    "scriptCode",
    "getElementById",
    "<i\x20class=\x22fas\x20fa-times-circle\x22></i>\x20Token\x20tidak\x20aktif",
    "9409190jLOqbM",
  ];
  a0_0x19c4 = function () {
    return _0x47387d;
  };
  return a0_0x19c4();
}
function closeMenu() {
  const _0xda54f3 = a0_0x550970;
  (navToggle[_0xda54f3(0x161)][_0xda54f3(0x194)](_0xda54f3(0x16e)),
    navMenu[_0xda54f3(0x161)][_0xda54f3(0x194)](_0xda54f3(0x16e)));
}
(document[a0_0x550970(0x165)](a0_0x550970(0x160))[a0_0x550970(0x18c)](
  (_0x480f94) => {
    const _0x3344d3 = a0_0x550970;
    _0x480f94[_0x3344d3(0x199)](_0x3344d3(0x15c), closeMenu);
  },
),
  document[a0_0x550970(0x199)](a0_0x550970(0x15c), (_0x2c8181) => {
    const _0x58b6af = a0_0x550970;
    !navMenu["contains"](_0x2c8181[_0x58b6af(0x15b)]) &&
      !navToggle["contains"](_0x2c8181[_0x58b6af(0x15b)]) &&
      closeMenu();
  }));
function checkToken() {
  const _0x1a9814 = a0_0x550970,
    _0x19a069 = document[_0x1a9814(0x1a0)](_0x1a9814(0x1ac)),
    _0x44255f = document[_0x1a9814(0x1a0)]("checkBtn"),
    _0x3e4644 = document[_0x1a9814(0x1a0)](_0x1a9814(0x17a)),
    _0xc6d5a6 = document["getElementById"](_0x1a9814(0x159)),
    _0x4e62e6 = document["getElementById"](_0x1a9814(0x17b)),
    _0x2bde38 = document[_0x1a9814(0x1a0)]("expiryDate"),
    _0x20e20b = document[_0x1a9814(0x1a0)](_0x1a9814(0x16c)),
    _0x367a9d = _0x19a069["value"][_0x1a9814(0x168)]();
  if (!_0x367a9d) {
    ((_0xc6d5a6[_0x1a9814(0x1a4)] = "Masukkan\x20token\x20terlebih\x20dahulu!"),
      (_0xc6d5a6[_0x1a9814(0x192)] = _0x1a9814(0x1a6)),
      _0x3e4644[_0x1a9814(0x161)][_0x1a9814(0x194)](_0x1a9814(0x198)));
    return;
  }
  ((_0x44255f[_0x1a9814(0x1a5)] = !![]),
    (_0x44255f["innerHTML"] = _0x1a9814(0x186)),
    (_0xc6d5a6[_0x1a9814(0x1a4)] = _0x1a9814(0x191)),
    (_0xc6d5a6[_0x1a9814(0x192)] = _0x1a9814(0x177)),
    _0x3e4644["classList"][_0x1a9814(0x194)](_0x1a9814(0x198)),
    fetch(_0x1a9814(0x182))
      [_0x1a9814(0x183)]((_0x1bc131) => {
        const _0x58043e = _0x1a9814;
        if (!_0x1bc131["ok"]) throw new Error(_0x58043e(0x185));
        return _0x1bc131[_0x58043e(0x19e)]();
      })
      [_0x1a9814(0x183)]((_0x45335b) => {
        const _0x4cbb42 = _0x1a9814,
          _0x127e1e = _0x45335b["licenses"] || [],
          _0x3e87ea = _0x127e1e["find"](
            (_0x2fd3e5) =>
              _0x2fd3e5[_0x4cbb42(0x17c)][_0x4cbb42(0x168)]() ===
              _0x367a9d[_0x4cbb42(0x168)](),
          ),
          _0x4c040c = new Date(
            _0x3e87ea?.[_0x4cbb42(0x174)] || _0x4cbb42(0x190),
          ),
          _0x5e10e7 = new Date(),
          _0x350a5a = Math["ceil"](
            (_0x4c040c - _0x5e10e7) / (0x3e8 * 0x3c * 0x3c * 0x18),
          );
        ((_0x4e62e6[_0x4cbb42(0x1a4)] =
          _0x3e87ea?.[_0x4cbb42(0x180)] || _0x4cbb42(0x169)),
          (_0x2bde38[_0x4cbb42(0x1a4)] = new Date(
            _0x3e87ea?.[_0x4cbb42(0x174)] || _0x4cbb42(0x17f),
          )["toLocaleDateString"](_0x4cbb42(0x167))));
        if (!_0x3e87ea) _0x20e20b[_0x4cbb42(0x1a4)] = _0x4cbb42(0x1a8);
        else {
          if (!_0x3e87ea["active"])
            _0x20e20b[_0x4cbb42(0x1a4)] = _0x4cbb42(0x179);
          else
            _0x4c040c <= _0x5e10e7
              ? (_0x20e20b["textContent"] = "⏰\x20SUDAH\x20EXPIRED")
              : (_0x20e20b[_0x4cbb42(0x1a4)] = _0x4cbb42(0x15e));
        }
        if (!_0x3e87ea)
          ((_0xc6d5a6[_0x4cbb42(0x19d)] =
            "<i\x20class=\x22fas\x20fa-times-circle\x22></i>\x20Token\x20tidak\x20valid"),
            (_0xc6d5a6["className"] = _0x4cbb42(0x1a6)));
        else {
          if (!_0x3e87ea[_0x4cbb42(0x16e)])
            ((_0xc6d5a6[_0x4cbb42(0x19d)] = _0x4cbb42(0x1a1)),
              (_0xc6d5a6["className"] = "status\x20invalid"));
          else
            _0x4c040c <= _0x5e10e7
              ? ((_0xc6d5a6[_0x4cbb42(0x19d)] = _0x4cbb42(0x1b0)),
                (_0xc6d5a6["className"] = _0x4cbb42(0x1a6)))
              : ((_0xc6d5a6[_0x4cbb42(0x19d)] =
                  _0x4cbb42(0x171) +
                  _0x350a5a +
                  "\x20hari\x20penggunaan\x20token.<br>Silakan\x20gunakan\x20hingga\x20" +
                  _0x4c040c[_0x4cbb42(0x16f)]("id-ID")),
                (_0xc6d5a6[_0x4cbb42(0x192)] = "status\x20valid"));
        }
        _0x3e4644[_0x4cbb42(0x161)][_0x4cbb42(0x176)](_0x4cbb42(0x198));
      })
      [_0x1a9814(0x1aa)]((_0x5e354a) => {
        const _0x259cca = _0x1a9814;
        (console["error"]("Token\x20check\x20error:", _0x5e354a),
          (_0xc6d5a6[_0x259cca(0x19d)] = _0x259cca(0x1ae)),
          (_0xc6d5a6[_0x259cca(0x192)] = _0x259cca(0x1a6)),
          _0x3e4644["classList"][_0x259cca(0x176)](_0x259cca(0x198)));
      })
      [_0x1a9814(0x17d)](() => {
        const _0x555fff = _0x1a9814;
        ((_0x44255f[_0x555fff(0x1a5)] = ![]),
          (_0x44255f[_0x555fff(0x19d)] = _0x555fff(0x189)));
      }));
}
document["getElementById"]("tokenForm") &&
  (document[a0_0x550970(0x1a0)](a0_0x550970(0x16a))[a0_0x550970(0x199)](
    "submit",
    (_0x22ae74) => {
      const _0x40648e = a0_0x550970;
      (_0x22ae74[_0x40648e(0x196)](), checkToken());
    },
  ),
  document[a0_0x550970(0x1a0)](a0_0x550970(0x1ac))[a0_0x550970(0x199)](
    "keypress",
    (_0x4066a5) => {
      const _0x2639a5 = a0_0x550970;
      _0x4066a5[_0x2639a5(0x1b5)] === _0x2639a5(0x181) && checkToken();
    },
  ));
