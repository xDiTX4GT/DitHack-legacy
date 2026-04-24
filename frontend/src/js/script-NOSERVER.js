const a0_0x2c2816 = a0_0x2295;
(function (_0x1d2593, _0x1bb973) {
  const _0x20a55b = a0_0x2295,
    _0x2679d9 = _0x1d2593();
  while (!![]) {
    try {
      const _0x21883f =
        parseInt(_0x20a55b(0xce)) / 0x1 +
        parseInt(_0x20a55b(0x94)) / 0x2 +
        parseInt(_0x20a55b(0xab)) / 0x3 +
        parseInt(_0x20a55b(0xda)) / 0x4 +
        parseInt(_0x20a55b(0xa5)) / 0x5 +
        parseInt(_0x20a55b(0xad)) / 0x6 +
        (parseInt(_0x20a55b(0x92)) / 0x7) * (-parseInt(_0x20a55b(0x86)) / 0x8);
      if (_0x21883f === _0x1bb973) break;
      else _0x2679d9["push"](_0x2679d9["shift"]());
    } catch (_0xa270d3) {
      _0x2679d9["push"](_0x2679d9["shift"]());
    }
  }
})(a0_0x32d6, 0xa845c);
const routes = {
  "#home": a0_0x2c2816(0xb4),
  "#install": "page-install",
  "#pricing": a0_0x2c2816(0xb4),
  "#tokencoy": a0_0x2c2816(0xc9),
  "#warnings": a0_0x2c2816(0xbf),
  "#qna": "page-install",
  "#contact": a0_0x2c2816(0xb4),
  "#tutorial": a0_0x2c2816(0xbf),
};
let currentPageId = null;
function handleRoute() {
  const _0x5f4c9d = a0_0x2c2816,
    _0x36c26a = window["location"][_0x5f4c9d(0xc6)] || _0x5f4c9d(0xb6),
    _0x3e8a56 = routes[_0x36c26a],
    _0x508e36 = document[_0x5f4c9d(0x9c)](_0x5f4c9d(0xac)),
    _0x15bd6b = document[_0x5f4c9d(0x8c)](_0x3e8a56),
    _0x2a86c2 = _0x508e36 && _0x508e36["id"] === _0x3e8a56;
  document["querySelectorAll"](".page")[_0x5f4c9d(0x81)]((_0x319a5b) => {
    const _0x29e9f8 = _0x5f4c9d;
    _0x319a5b[_0x29e9f8(0x96)][_0x29e9f8(0xcf)](_0x29e9f8(0xb2));
  });
  if (_0x15bd6b) _0x15bd6b[_0x5f4c9d(0x96)][_0x5f4c9d(0xa1)](_0x5f4c9d(0xb2));
  const _0x368711 = document[_0x5f4c9d(0x9c)](_0x36c26a);
  (_0x368711 &&
    requestAnimationFrame(() => {
      scrollToSection(_0x368711, _0x2a86c2);
    }),
    (currentPageId = _0x3e8a56));
}
function scrollToSection(_0x54ad8d, _0x91e6c7 = !![]) {
  const _0x12aeb6 = a0_0x2c2816,
    _0x20f02b =
      _0x54ad8d[_0x12aeb6(0xd6)]()[_0x12aeb6(0x9f)] +
      window[_0x12aeb6(0xa0)] -
      0x50;
  (!_0x91e6c7 &&
    (document[_0x12aeb6(0xb5)]["style"][_0x12aeb6(0xc0)] = _0x12aeb6(0xb9)),
    window["scrollTo"]({
      top: _0x20f02b,
      behavior: _0x91e6c7 ? _0x12aeb6(0xd7) : _0x12aeb6(0xb9),
    }),
    !_0x91e6c7 &&
      setTimeout(() => {
        const _0x2212d4 = _0x12aeb6;
        document[_0x2212d4(0xb5)]["style"][_0x2212d4(0xc0)] = _0x2212d4(0xd7);
      }, 0x32));
}
function a0_0x2295(_0x2221cc, _0x54f993) {
  _0x2221cc = _0x2221cc - 0x81;
  const _0x32d676 = a0_0x32d6();
  let _0x229572 = _0x32d676[_0x2221cc];
  return _0x229572;
}
(window[a0_0x2c2816(0xa8)](a0_0x2c2816(0xbc), handleRoute),
  window["addEventListener"](a0_0x2c2816(0xd8), handleRoute));
function copyScript() {
  const _0x35a5a3 = a0_0x2c2816,
    _0xcdcbe6 = document[_0x35a5a3(0x8c)](_0x35a5a3(0xdc))[_0x35a5a3(0xd4)],
    _0x4a1b91 = document[_0x35a5a3(0x8c)](_0x35a5a3(0x88)),
    _0x3ec096 = _0x4a1b91["querySelector"](_0x35a5a3(0x87)),
    _0x29e6a0 = _0x4a1b91[_0x35a5a3(0x9c)](_0x35a5a3(0x82));
  navigator[_0x35a5a3(0x9a)]
    [_0x35a5a3(0xc3)](_0xcdcbe6)
    [_0x35a5a3(0xb1)](() => {
      const _0x5aecf8 = _0x35a5a3;
      ((_0x3ec096["textContent"] = _0x5aecf8(0xd5)),
        _0x4a1b91[_0x5aecf8(0x96)][_0x5aecf8(0xa1)]("copied"),
        setTimeout(() => {
          const _0x29e17a = _0x5aecf8;
          ((_0x3ec096[_0x29e17a(0xd4)] = _0x29e17a(0x91)),
            (_0x29e6a0[_0x29e17a(0xbb)] =
              "<i\x20class=\x22fas\x20fa-copy\x22></i>"),
            _0x4a1b91[_0x29e17a(0x96)]["remove"]("copied"));
        }, 0x7d0));
    })
    ["catch"](() => {
      const _0x6ae06d = _0x35a5a3;
      ((_0x3ec096[_0x6ae06d(0xd4)] = "Gagal!"),
        _0x4a1b91[_0x6ae06d(0x96)][_0x6ae06d(0xa1)](_0x6ae06d(0xdd)),
        setTimeout(() => {
          const _0x8f3673 = _0x6ae06d;
          ((_0x3ec096[_0x8f3673(0xd4)] = "Salin\x20Script"),
            (_0x29e6a0[_0x8f3673(0xbb)] =
              "<i\x20class=\x22fas\x20fa-copy\x22></i>"),
            _0x4a1b91[_0x8f3673(0x96)]["remove"](_0x8f3673(0xdd)));
        }, 0x7d0));
    });
}
window[a0_0x2c2816(0xa8)](a0_0x2c2816(0xa9), () => {
  const _0x52dc46 = a0_0x2c2816,
    _0x4130d8 = document[_0x52dc46(0x9c)](_0x52dc46(0xc1));
  _0x4130d8?.[_0x52dc46(0x96)][_0x52dc46(0xaa)](
    _0x52dc46(0x8a),
    window[_0x52dc46(0xa0)] > 0x32,
  );
});
const navToggle = document[a0_0x2c2816(0x9c)](".nav-toggle"),
  navMenu = document["querySelector"](a0_0x2c2816(0xdb));
(navToggle?.[a0_0x2c2816(0xa8)](a0_0x2c2816(0x99), () => {
  const _0x26e01e = a0_0x2c2816;
  (navToggle[_0x26e01e(0x96)]["toggle"]("active"),
    navMenu?.[_0x26e01e(0x96)]["toggle"](_0x26e01e(0xb2)));
}),
  document[a0_0x2c2816(0xca)](".nav-link")[a0_0x2c2816(0x81)]((_0x532c83) => {
    const _0x108b5e = a0_0x2c2816;
    _0x532c83[_0x108b5e(0xa8)](_0x108b5e(0x99), () => {
      const _0x303ec1 = _0x108b5e;
      (navToggle[_0x303ec1(0x96)][_0x303ec1(0xcf)](_0x303ec1(0xb2)),
        navMenu["classList"]["remove"](_0x303ec1(0xb2)));
    });
  }));
function closeMenu() {
  const _0x55d666 = a0_0x2c2816;
  (navToggle[_0x55d666(0x96)]["remove"](_0x55d666(0xb2)),
    navMenu["classList"]["remove"](_0x55d666(0xb2)));
}
(document[a0_0x2c2816(0xca)](".nav-link")[a0_0x2c2816(0x81)]((_0xb9a3ac) => {
  const _0x30468e = a0_0x2c2816;
  _0xb9a3ac["addEventListener"](_0x30468e(0x99), closeMenu);
}),
  document[a0_0x2c2816(0xa8)](a0_0x2c2816(0x99), (_0x141879) => {
    const _0x550193 = a0_0x2c2816;
    !navMenu[_0x550193(0xc8)](_0x141879["target"]) &&
      !navToggle[_0x550193(0xc8)](_0x141879[_0x550193(0xc2)]) &&
      closeMenu();
  }));
function a0_0x32d6() {
  const _0xed3d78 = [
    "trim",
    "tokenStatus",
    "Memeriksa\x20token...",
    "statusMessage",
    "Salin\x20Script",
    "19328239KMOeKB",
    "id-ID",
    "914154yZxjko",
    "Server\x20error",
    "classList",
    "json",
    "show",
    "click",
    "clipboard",
    "https://dithackvip.vercel.app/xditt4gt.json",
    "querySelector",
    "expired",
    "status\x20invalid",
    "top",
    "scrollY",
    "add",
    "Token\x20check\x20error:",
    "code",
    "<span\x20class=\x22spinner\x22></span>\x20Memeriksa...",
    "2727655wbrOKw",
    "<i\x20class=\x22fas\x20fa-times-circle\x22></i>\x20Token\x20tidak\x20valid",
    "find",
    "addEventListener",
    "scroll",
    "toggle",
    "3195297SyJkBQ",
    ".page.active",
    "727680dtPsXk",
    "Enter",
    "className",
    "key",
    "then",
    "active",
    "<i\x20class=\x22fas\x20fa-exclamation-triangle\x22></i>\x20Gagal\x20mengambil\x20data,\x20silahkan\x20hubungi\x20admin...",
    "page-home",
    "documentElement",
    "#home",
    "tokenInput",
    "❌\x20TIDAK\x20AKTIF",
    "auto",
    "disabled",
    "innerHTML",
    "hashchange",
    "<i\x20class=\x22fas\x20fa-times-circle\x22></i>\x20Token\x20sudah\x20expired",
    "finally",
    "page-install",
    "scrollBehavior",
    ".navbar",
    "target",
    "writeText",
    "catch",
    "checkBtn",
    "hash",
    "value",
    "contains",
    "page-token",
    "querySelectorAll",
    "toLocaleDateString",
    "<i\x20class=\x22fas\x20fa-search\x22></i>\x20Cek\x20Token",
    "expiryDate",
    "219153NKsteC",
    "remove",
    "N/A",
    "\x20hari\x20penggunaan\x20token.<br>Silakan\x20gunakan\x20hingga\x20",
    "ceil",
    "licenses",
    "textContent",
    "Tersalin!\x20✓",
    "getBoundingClientRect",
    "smooth",
    "load",
    "✅\x20AKTIF",
    "4169124xmHhnI",
    ".nav-menu",
    "scriptCode",
    "error",
    "forEach",
    ".copy-icon",
    "<i\x20class=\x22fas\x20fa-check-circle\x22></i>\x20Token\x20VALID!<br>Sisa\x20",
    "ownerName",
    "status\x20loading",
    "8pOKCOr",
    ".copy-text",
    "copyBtn",
    "❌\x20TIDAK\x20VALID",
    "scrolled",
    "tokenForm",
    "getElementById",
  ];
  a0_0x32d6 = function () {
    return _0xed3d78;
  };
  return a0_0x32d6();
}
function checkToken() {
  const _0x23d29a = a0_0x2c2816,
    _0x2784c4 = document["getElementById"](_0x23d29a(0xb7)),
    _0x546095 = document[_0x23d29a(0x8c)](_0x23d29a(0xc5)),
    _0x516fe9 = document["getElementById"]("results"),
    _0x3fee66 = document[_0x23d29a(0x8c)](_0x23d29a(0x90)),
    _0x5f255b = document[_0x23d29a(0x8c)](_0x23d29a(0x84)),
    _0x4b8ffa = document["getElementById"](_0x23d29a(0xcd)),
    _0x57f7a6 = document["getElementById"](_0x23d29a(0x8e)),
    _0x1f1f2e = _0x2784c4[_0x23d29a(0xc7)][_0x23d29a(0x8d)]();
  if (!_0x1f1f2e) {
    ((_0x3fee66[_0x23d29a(0xd4)] = "Masukkan\x20token\x20terlebih\x20dahulu!"),
      (_0x3fee66[_0x23d29a(0xaf)] = _0x23d29a(0x9e)),
      _0x516fe9[_0x23d29a(0x96)][_0x23d29a(0xcf)](_0x23d29a(0x98)));
    return;
  }
  ((_0x546095[_0x23d29a(0xba)] = !![]),
    (_0x546095[_0x23d29a(0xbb)] = _0x23d29a(0xa4)),
    (_0x3fee66["textContent"] = _0x23d29a(0x8f)),
    (_0x3fee66[_0x23d29a(0xaf)] = _0x23d29a(0x85)),
    _0x516fe9["classList"][_0x23d29a(0xcf)](_0x23d29a(0x98)),
    fetch(_0x23d29a(0x9b))
      ["then"]((_0xd39067) => {
        const _0x47c1c8 = _0x23d29a;
        if (!_0xd39067["ok"]) throw new Error(_0x47c1c8(0x95));
        return _0xd39067[_0x47c1c8(0x97)]();
      })
      [_0x23d29a(0xb1)]((_0x2a3bd3) => {
        const _0x3aa440 = _0x23d29a,
          _0x376220 = _0x2a3bd3[_0x3aa440(0xd3)] || [],
          _0xe417ad = _0x376220[_0x3aa440(0xa7)](
            (_0x433afd) =>
              _0x433afd[_0x3aa440(0xa3)][_0x3aa440(0x8d)]() ===
              _0x1f1f2e[_0x3aa440(0x8d)](),
          ),
          _0x19fc27 = new Date(_0xe417ad?.[_0x3aa440(0x9d)] || "2020-01-01"),
          _0x410cf5 = new Date(),
          _0x246141 = Math[_0x3aa440(0xd2)](
            (_0x19fc27 - _0x410cf5) / (0x3e8 * 0x3c * 0x3c * 0x18),
          );
        ((_0x5f255b[_0x3aa440(0xd4)] =
          _0xe417ad?.["owner"] || "Tidak\x20diketahui"),
          (_0x4b8ffa[_0x3aa440(0xd4)] = new Date(
            _0xe417ad?.["expired"] || _0x3aa440(0xd0),
          )[_0x3aa440(0xcb)](_0x3aa440(0x93))));
        if (!_0xe417ad) _0x57f7a6[_0x3aa440(0xd4)] = _0x3aa440(0x89);
        else {
          if (!_0xe417ad["active"]) _0x57f7a6["textContent"] = _0x3aa440(0xb8);
          else
            _0x19fc27 <= _0x410cf5
              ? (_0x57f7a6[_0x3aa440(0xd4)] = "⏰\x20SUDAH\x20EXPIRED")
              : (_0x57f7a6[_0x3aa440(0xd4)] = _0x3aa440(0xd9));
        }
        if (!_0xe417ad)
          ((_0x3fee66["innerHTML"] = _0x3aa440(0xa6)),
            (_0x3fee66[_0x3aa440(0xaf)] = _0x3aa440(0x9e)));
        else {
          if (!_0xe417ad["active"])
            ((_0x3fee66["innerHTML"] =
              "<i\x20class=\x22fas\x20fa-times-circle\x22></i>\x20Token\x20tidak\x20aktif"),
              (_0x3fee66[_0x3aa440(0xaf)] = _0x3aa440(0x9e)));
          else
            _0x19fc27 <= _0x410cf5
              ? ((_0x3fee66[_0x3aa440(0xbb)] = _0x3aa440(0xbd)),
                (_0x3fee66[_0x3aa440(0xaf)] = "status\x20invalid"))
              : ((_0x3fee66[_0x3aa440(0xbb)] =
                  _0x3aa440(0x83) +
                  _0x246141 +
                  _0x3aa440(0xd1) +
                  _0x19fc27["toLocaleDateString"]("id-ID")),
                (_0x3fee66["className"] = "status\x20valid"));
        }
        _0x516fe9["classList"][_0x3aa440(0xa1)]("show");
      })
      [_0x23d29a(0xc4)]((_0x307bd2) => {
        const _0x363cb2 = _0x23d29a;
        (console["error"](_0x363cb2(0xa2), _0x307bd2),
          (_0x3fee66[_0x363cb2(0xbb)] = _0x363cb2(0xb3)),
          (_0x3fee66["className"] = _0x363cb2(0x9e)),
          _0x516fe9["classList"][_0x363cb2(0xa1)](_0x363cb2(0x98)));
      })
      [_0x23d29a(0xbe)](() => {
        const _0x433a3b = _0x23d29a;
        ((_0x546095[_0x433a3b(0xba)] = ![]),
          (_0x546095[_0x433a3b(0xbb)] = _0x433a3b(0xcc)));
      }));
}
document[a0_0x2c2816(0x8c)](a0_0x2c2816(0x8b)) &&
  (document["getElementById"](a0_0x2c2816(0x8b))[a0_0x2c2816(0xa8)](
    "submit",
    (_0x10809c) => {
      (_0x10809c["preventDefault"](), checkToken());
    },
  ),
  document[a0_0x2c2816(0x8c)](a0_0x2c2816(0xb7))[a0_0x2c2816(0xa8)](
    "keypress",
    (_0x710e0f) => {
      const _0x3a3c6f = a0_0x2c2816;
      _0x710e0f[_0x3a3c6f(0xb0)] === _0x3a3c6f(0xae) && checkToken();
    },
  ));
