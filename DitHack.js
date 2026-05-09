function a0_0x549b(_0x4b485c, _0x359aa0) {
  _0x4b485c = _0x4b485c - 0xad;
  const _0x5dd374 = a0_0x5dd3();
  let _0x549b6a = _0x5dd374[_0x4b485c];
  return _0x549b6a;
}
((function (_0x4f3dfc, _0x301c1a) {
  const _0x19602d = a0_0x549b,
    _0x46b08c = _0x4f3dfc();
  while (!![]) {
    try {
      const _0x3d675c =
        (parseInt(_0x19602d(0x170)) / 0x1) *
          (parseInt(_0x19602d(0x17c)) / 0x2) +
        -parseInt(_0x19602d(0x1d7)) / 0x3 +
        (parseInt(_0x19602d(0x1bb)) / 0x4) *
          (-parseInt(_0x19602d(0x1a0)) / 0x5) +
        (-parseInt(_0x19602d(0x12c)) / 0x6) *
          (-parseInt(_0x19602d(0xb4)) / 0x7) +
        (parseInt(_0x19602d(0x1ca)) / 0x8) *
          (parseInt(_0x19602d(0x182)) / 0x9) +
        parseInt(_0x19602d(0x186)) / 0xa +
        (parseInt(_0x19602d(0x13d)) / 0xb) *
          (-parseInt(_0x19602d(0x130)) / 0xc);
      if (_0x3d675c === _0x301c1a) break;
      else _0x46b08c["push"](_0x46b08c["shift"]());
    } catch (_0x25b645) {
      _0x46b08c["push"](_0x46b08c["shift"]());
    }
  }
})(a0_0x5dd3, 0x97102),
  (function () {
    "use strict";
    const _0x23682d = a0_0x549b;
    async function _0x304a01(_0x984b4e) {
      const _0x3c916d = a0_0x549b;
      try {
        const _0x3e85d7 = await fetch(_0x3c916d(0x174) + _0x984b4e);
        if (_0x3e85d7[_0x3c916d(0xd6)] === 0x194)
          return { valid: ![], message: "Token\x20tidak\x20valid!" };
        if (!_0x3e85d7["ok"])
          return {
            valid: ![],
            message: "Server\x20error,\x20hubungi\x20admin!",
          };
        const _0x29cb6e = await _0x3e85d7[_0x3c916d(0x1af)](),
          _0x4020e1 = new Date(_0x29cb6e[_0x3c916d(0x13e)]),
          _0xf8b1cb = new Date();
        if (!_0x29cb6e[_0x3c916d(0x139)])
          return { valid: ![], message: "Token\x20tidak\x20aktif!" };
        if (_0x4020e1 < _0xf8b1cb)
          return {
            valid: ![],
            message: _0x3c916d(0x131) + _0x29cb6e["expired"],
          };
        return {
          valid: !![],
          message: _0x3c916d(0x1a5) + _0x29cb6e["owner"] + "!",
          owner: _0x29cb6e[_0x3c916d(0xae)],
        };
      } catch (_0x11b597) {
        return (
          console[_0x3c916d(0x114)](_0x3c916d(0xb1), _0x11b597),
          {
            valid: ![],
            message:
              "Error\x20validasi\x20Token.\x20Pastikan\x20terhubung\x20internet!",
          }
        );
      }
    }
    function _0x58eceb() {
      const _0x2f056d = a0_0x549b,
        _0x46fcbd = document[_0x2f056d(0x18b)](_0x2f056d(0x115));
      if (_0x46fcbd) _0x46fcbd[_0x2f056d(0x1d4)]();
      const _0x1c9e0c = window[_0x2f056d(0x1bd)] <= 0x1e0,
        _0x5673d1 = _0x1c9e0c ? "16px" : _0x2f056d(0x107),
        _0x35b5ae = _0x1c9e0c ? _0x2f056d(0xcd) : _0x2f056d(0x107),
        _0x27df1f = _0x1c9e0c ? _0x2f056d(0x1d8) : _0x2f056d(0xba),
        _0x485000 = _0x1c9e0c ? "8px\x2010px" : "10px\x2012px",
        _0xd2c5f2 = _0x1c9e0c ? "8px" : _0x2f056d(0x1bf),
        _0x5b882d = _0x1c9e0c ? _0x2f056d(0xff) : _0x2f056d(0x1bf),
        _0xce3583 = _0x1c9e0c ? _0x2f056d(0x12b) : _0x2f056d(0xad),
        _0x3d5fb6 = _0x1c9e0c ? _0x2f056d(0xad) : _0x2f056d(0xff),
        _0x6f7064 = _0x1c9e0c ? "12px" : _0x2f056d(0x109),
        _0x6eabd = document[_0x2f056d(0xeb)](_0x2f056d(0x10c));
      ((_0x6eabd["id"] = _0x2f056d(0x115)),
        (_0x6eabd["style"]["cssText"] =
          "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20position:\x20fixed\x20!important;\x20top:\x200\x20!important;\x20left:\x200\x20!important;\x20right:\x200\x20!important;\x20bottom:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(0,\x200,\x200,\x200.85)\x20!important;\x20display:\x20flex\x20!important;\x20align-items:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20justify-content:\x20center\x20!important;\x20z-index:\x209999999\x20!important;\x20font-family:\x20\x27Segoe\x20UI\x27,\x20Inter,\x20system-ui,\x20sans-serif\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20padding:\x2010px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20"));
      const _0x383bd4 = document[_0x2f056d(0xeb)](_0x2f056d(0x10c));
      _0x383bd4[_0x2f056d(0xd2)][_0x2f056d(0x105)] =
        "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#ffffff\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20padding:\x20" +
        _0x5673d1 +
        _0x2f056d(0x197);
      const _0x2172d9 = document[_0x2f056d(0xeb)]("h2");
      ((_0x2172d9[_0x2f056d(0x17e)] = _0x2f056d(0x1b8)),
        (_0x2172d9["style"][_0x2f056d(0x105)] =
          _0x2f056d(0xf9) +
          _0x6f7064 +
          "\x200\x20!important;\x20font-size:\x20" +
          _0x35b5ae +
          _0x2f056d(0x102)));
      const _0x4afb3b = document[_0x2f056d(0xeb)](_0x2f056d(0xb9));
      ((_0x4afb3b[_0x2f056d(0x198)] = _0x2f056d(0xb8)),
        (_0x4afb3b["id"] = _0x2f056d(0x1a9)),
        (_0x4afb3b["placeholder"] = _0x2f056d(0x188)),
        (_0x4afb3b[_0x2f056d(0xd2)][_0x2f056d(0x105)] =
          _0x2f056d(0x157) +
          _0x485000 +
          "\x20!important;\x20border-radius:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000\x20!important;\x20background:\x20#fff\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#333\x20!important;\x20font-size:\x20" +
          _0x27df1f +
          _0x2f056d(0x1a2) +
          _0x5b882d +
          _0x2f056d(0x1c0)));
      const _0x2444b5 = document[_0x2f056d(0xeb)](_0x2f056d(0x10c));
      ((_0x2444b5["id"] = _0x2f056d(0x178)),
        (_0x2444b5[_0x2f056d(0xd2)][_0x2f056d(0x105)] =
          _0x2f056d(0x123) +
          _0x27df1f +
          _0x2f056d(0xf0) +
          _0xce3583 +
          _0x2f056d(0x11c)));
      const _0x6c5edc = document[_0x2f056d(0xeb)]("button");
      ((_0x6c5edc["textContent"] = _0x2f056d(0x128)),
        (_0x6c5edc["id"] = _0x2f056d(0x1aa)),
        (_0x6c5edc[_0x2f056d(0xd2)][_0x2f056d(0x105)] =
          _0x2f056d(0x157) +
          _0xd2c5f2 +
          _0x2f056d(0x1d9) +
          _0x27df1f +
          _0x2f056d(0x16c)));
      const _0x454cf4 = document[_0x2f056d(0xeb)]("p");
      return (
        (_0x454cf4[_0x2f056d(0xfb)] = _0x2f056d(0x160)),
        (_0x454cf4[_0x2f056d(0xd2)]["cssText"] =
          _0x2f056d(0x10f) +
          (_0x1c9e0c ? _0x2f056d(0x1c2) : _0x2f056d(0x1d8)) +
          _0x2f056d(0xf0) +
          _0x3d5fb6 +
          _0x2f056d(0x119)),
        _0x383bd4["appendChild"](_0x2172d9),
        _0x383bd4[_0x2f056d(0x110)](_0x4afb3b),
        _0x383bd4[_0x2f056d(0x110)](_0x6c5edc),
        _0x383bd4["appendChild"](_0x2444b5),
        _0x383bd4[_0x2f056d(0x110)](_0x454cf4),
        _0x6eabd[_0x2f056d(0x110)](_0x383bd4),
        document["body"][_0x2f056d(0x110)](_0x6eabd),
        (_0x6c5edc[_0x2f056d(0xe1)] = async () => {
          const _0x2b5d9d = _0x2f056d,
            _0x25d9a2 = _0x4afb3b[_0x2b5d9d(0x18a)][_0x2b5d9d(0x1ae)]();
          if (!_0x25d9a2) {
            ((_0x2444b5[_0x2b5d9d(0x17e)] =
              "Masukkan\x20Token\x20terlebih\x20dahulu!"),
              (_0x2444b5["style"][_0x2b5d9d(0x1b7)] = "#ff6b6b"));
            return;
          }
          ((_0x6c5edc["textContent"] = _0x2b5d9d(0x136)),
            (_0x6c5edc[_0x2b5d9d(0x168)] = !![]),
            (_0x6c5edc["style"][_0x2b5d9d(0x146)] = "0.7"));
          const _0x149e24 = await _0x304a01(_0x25d9a2);
          _0x149e24["valid"]
            ? ((_0x2444b5[_0x2b5d9d(0x17e)] = "✓\x20" + _0x149e24["message"]),
              (_0x2444b5[_0x2b5d9d(0xd2)][_0x2b5d9d(0x1b7)] = _0x2b5d9d(0x16e)),
              (_0x6c5edc[_0x2b5d9d(0x17e)] = _0x2b5d9d(0x111)),
              (_0x6c5edc[_0x2b5d9d(0xd2)]["background"] = _0x2b5d9d(0x1b5)),
              localStorage[_0x2b5d9d(0x129)](_0x2b5d9d(0x108), _0x25d9a2),
              setTimeout(() => {
                const _0x2b7ee9 = _0x2b5d9d;
                (_0x6eabd[_0x2b7ee9(0x1d4)](), _0x29ea5d());
              }, 0x5dc))
            : ((_0x2444b5["textContent"] =
                "✗\x20" + _0x149e24[_0x2b5d9d(0x101)]),
              (_0x2444b5[_0x2b5d9d(0xd2)][_0x2b5d9d(0x1b7)] = "#ff6b6b"),
              (_0x6c5edc[_0x2b5d9d(0x17e)] = _0x2b5d9d(0x128)),
              (_0x6c5edc[_0x2b5d9d(0x168)] = ![]),
              (_0x6c5edc[_0x2b5d9d(0xd2)][_0x2b5d9d(0x146)] = "1"));
        }),
        _0x4afb3b[_0x2f056d(0x16d)]("keypress", (_0x53dccf) => {
          const _0x2af35a = _0x2f056d;
          _0x53dccf[_0x2af35a(0xe4)] === _0x2af35a(0xf4) &&
            _0x6c5edc["click"]();
        }),
        setTimeout(() => _0x4afb3b["focus"](), 0x64),
        _0x6eabd
      );
    }
    function _0x143a20() {
      _0x58eceb();
    }
    const _0x1e030b = window[_0x23682d(0x16d)],
      _0x41aea8 = document[_0x23682d(0x16d)],
      _0x3c4c1c = EventTarget
        ? EventTarget[_0x23682d(0x19d)][_0x23682d(0x16d)]
        : null,
      _0xa63a6e = [
        _0x23682d(0xc3),
        _0x23682d(0x1cd),
        _0x23682d(0x1ab),
        _0x23682d(0x152),
        _0x23682d(0x194),
        _0x23682d(0xef),
        _0x23682d(0x19e),
        _0x23682d(0xf3),
        _0x23682d(0xf5),
      ];
    (Object[_0x23682d(0x11a)](document, _0x23682d(0x164), {
      get: function () {
        return ![];
      },
      configurable: ![],
    }),
      Object["defineProperty"](document, _0x23682d(0xfd), {
        get: function () {
          const _0x5bb5ce = _0x23682d;
          return _0x5bb5ce(0xe2);
        },
        configurable: ![],
      }),
      Object["defineProperty"](document, _0x23682d(0x1a6), {
        get: function () {
          return null;
        },
        set: function () {},
        configurable: ![],
      }),
      Object[_0x23682d(0x11a)](window, "onfocus", {
        get: function () {
          return function () {};
        },
        set: function () {},
        configurable: ![],
      }),
      Object[_0x23682d(0x11a)](window, "onblur", {
        get: function () {
          return function () {};
        },
        set: function () {},
        configurable: ![],
      }),
      Object["defineProperty"](window, _0x23682d(0x141), {
        get: function () {
          return function () {};
        },
        set: function () {},
        configurable: ![],
      }));
    let _0x145614 = window[_0x23682d(0x1bd)],
      _0x3ce89b = window[_0x23682d(0x116)];
    (Object[_0x23682d(0x11a)](window, _0x23682d(0x1bd), {
      get: function () {
        return _0x145614;
      },
      configurable: !![],
    }),
      Object[_0x23682d(0x11a)](window, _0x23682d(0x116), {
        get: function () {
          return _0x3ce89b;
        },
        configurable: !![],
      }),
      Object["defineProperty"](window, "outerWidth", {
        get: function () {
          return _0x145614;
        },
        configurable: !![],
      }),
      Object[_0x23682d(0x11a)](window, _0x23682d(0x156), {
        get: function () {
          return _0x3ce89b;
        },
        configurable: !![],
      }),
      Object[_0x23682d(0x11a)](screen, _0x23682d(0x15a), {
        get: function () {
          return 0x780;
        },
        configurable: !![],
      }),
      Object[_0x23682d(0x11a)](screen, _0x23682d(0x1c8), {
        get: function () {
          return 0x438;
        },
        configurable: !![],
      }),
      Object["defineProperty"](screen, _0x23682d(0x12e), {
        get: function () {
          return 0x780;
        },
        configurable: !![],
      }),
      Object[_0x23682d(0x11a)](screen, "availHeight", {
        get: function () {
          return 0x410;
        },
        configurable: !![],
      }),
      (window["setMockDimensions"] = function (_0x4f9038, _0x163b73) {
        const _0x12bd97 = _0x23682d;
        ((_0x145614 = _0x4f9038),
          (_0x3ce89b = _0x163b73),
          console[_0x12bd97(0x15d)](
            _0x12bd97(0xc7) + _0x4f9038 + "x" + _0x163b73,
          ));
      }),
      Object[_0x23682d(0x11a)](document, _0x23682d(0xd8), {
        get: function () {
          const _0x38fba1 = _0x23682d;
          return document[_0x38fba1(0xeb)](_0x38fba1(0x10c));
        },
        configurable: ![],
      }),
      Object[_0x23682d(0x11a)](document, _0x23682d(0x100), {
        get: function () {
          return ![];
        },
        configurable: ![],
      }),
      Object[_0x23682d(0x11a)](document, "onfullscreenchange", {
        get: function () {
          return function () {};
        },
        set: function () {},
        configurable: ![],
      }),
      Object[_0x23682d(0x11a)](document, _0x23682d(0x196), {
        get: function () {
          return function () {};
        },
        set: function () {},
        configurable: ![],
      }),
      (Element[_0x23682d(0x19d)][_0x23682d(0xb0)] = function () {
        const _0x5f1881 = _0x23682d;
        return Promise[_0x5f1881(0x1b4)](new Error(_0x5f1881(0xb6)));
      }),
      (document[_0x23682d(0x165)] = function () {
        const _0x1b0dc1 = _0x23682d;
        return Promise[_0x1b0dc1(0x1cf)]();
      }));
    if (Element[_0x23682d(0x19d)][_0x23682d(0x15c)])
      Element[_0x23682d(0x19d)]["webkitRequestFullscreen"] = function () {
        const _0x2d759d = _0x23682d;
        return Promise[_0x2d759d(0x1b4)](new Error(_0x2d759d(0xb6)));
      };
    if (document[_0x23682d(0xb3)])
      document[_0x23682d(0xb3)] = function () {
        return Promise["resolve"]();
      };
    if (Element[_0x23682d(0x19d)][_0x23682d(0x177)])
      Element[_0x23682d(0x19d)][_0x23682d(0x177)] = function () {
        const _0x406a7d = _0x23682d;
        return Promise["reject"](new Error(_0x406a7d(0xb6)));
      };
    if (document[_0x23682d(0xfa)])
      document["mozExitFullScreen"] = function () {
        const _0x1d3f6f = _0x23682d;
        return Promise[_0x1d3f6f(0x1cf)]();
      };
    if (Element["prototype"][_0x23682d(0x1cc)])
      Element[_0x23682d(0x19d)]["msRequestFullscreen"] = function () {
        const _0x2f21c1 = _0x23682d;
        return Promise[_0x2f21c1(0x1b4)](new Error(_0x2f21c1(0xb6)));
      };
    if (document["msExitFullscreen"])
      document[_0x23682d(0xcb)] = function () {
        return Promise["resolve"]();
      };
    (Object[_0x23682d(0x11a)](document, "oncontextmenu", {
      get: function () {
        return function () {};
      },
      set: function () {},
      configurable: ![],
    }),
      Object[_0x23682d(0x11a)](window, _0x23682d(0xdb), {
        get: function () {
          return function () {};
        },
        set: function () {},
        configurable: ![],
      }),
      (window["addEventListener"] = function (_0x5639d4, _0x49fee2, _0xb0fd0c) {
        const _0x329b3b = _0x23682d;
        if (_0xa63a6e[_0x329b3b(0x151)](_0x5639d4) !== -0x1) return;
        return _0x1e030b[_0x329b3b(0xfe)](
          this,
          _0x5639d4,
          _0x49fee2,
          _0xb0fd0c,
        );
      }),
      (document[_0x23682d(0x16d)] = function (_0x4ac321, _0x70f5f5, _0x4006c7) {
        const _0x1fc72a = _0x23682d;
        if (_0xa63a6e[_0x1fc72a(0x151)](_0x4ac321) !== -0x1) return;
        return _0x41aea8[_0x1fc72a(0xfe)](
          this,
          _0x4ac321,
          _0x70f5f5,
          _0x4006c7,
        );
      }));
    EventTarget &&
      EventTarget[_0x23682d(0x19d)] &&
      _0x3c4c1c &&
      (EventTarget["prototype"][_0x23682d(0x16d)] = function (
        _0x4c8ab6,
        _0x579ad1,
        _0x586983,
      ) {
        const _0x802ef8 = _0x23682d;
        if (_0xa63a6e[_0x802ef8(0x151)](_0x4c8ab6) !== -0x1) return;
        return _0x3c4c1c[_0x802ef8(0xfe)](
          this,
          _0x4c8ab6,
          _0x579ad1,
          _0x586983,
        );
      });
    console[_0x23682d(0x15d)](_0x23682d(0x137));
    const _0x164223 = document["getElementById"](_0x23682d(0x17d));
    if (_0x164223) _0x164223[_0x23682d(0x1d4)]();
    const _0x15fc8b = document[_0x23682d(0x18b)]("quizizz-hack-toggle");
    if (_0x15fc8b) _0x15fc8b[_0x23682d(0x1d4)]();
    let _0x18b08f = null,
      _0x32edec = ![],
      _0x3e769f = _0x23682d(0x117);
    function _0x5f336d() {
      const _0xed03ab = _0x23682d,
        _0x5d22a2 = document[_0xed03ab(0xeb)](_0xed03ab(0x10c));
      _0x5d22a2["id"] = _0xed03ab(0x17d);
      const _0x446e0e = window[_0xed03ab(0x1bd)] <= 0x300;
      Object[_0xed03ab(0x1ba)](_0x5d22a2[_0xed03ab(0xd2)], {
        position: _0xed03ab(0x19f),
        top: _0x446e0e ? _0xed03ab(0x1bf) : "50px",
        right: _0x446e0e ? _0xed03ab(0x1bf) : _0xed03ab(0xd4),
        left: _0x446e0e ? _0xed03ab(0x1bf) : _0xed03ab(0x166),
        width: _0x446e0e ? _0xed03ab(0x1d5) : _0xed03ab(0x121),
        maxHeight: _0x446e0e ? _0xed03ab(0xc0) : "500px",
        height: _0x446e0e ? _0xed03ab(0x166) : _0xed03ab(0x1a1),
        backgroundColor: _0xed03ab(0xb2),
        borderRadius: _0x446e0e ? "8px" : _0xed03ab(0x1d8),
        border: "2px\x20solid\x20#fbbf24",
        boxShadow: _0xed03ab(0x172),
        zIndex: "999999",
        display: _0xed03ab(0x149),
        flexDirection: _0xed03ab(0xc9),
        overflow: "hidden",
        fontFamily: "Inter,\x20system-ui,\x20sans-serif",
      });
      const _0xcd7436 = document[_0xed03ab(0xeb)](_0xed03ab(0x10c));
      Object[_0xed03ab(0x1ba)](_0xcd7436[_0xed03ab(0xd2)], {
        height: _0x446e0e ? _0xed03ab(0xf1) : _0xed03ab(0x1c9),
        minHeight: _0x446e0e ? _0xed03ab(0xf1) : _0xed03ab(0x1c9),
        backgroundColor: _0xed03ab(0x180),
        color: _0xed03ab(0x14c),
        display: _0xed03ab(0x149),
        alignItems: _0xed03ab(0x15b),
        justifyContent: _0xed03ab(0x1d2),
        padding: _0x446e0e ? _0xed03ab(0xc4) : "0\x2010px",
        cursor: _0xed03ab(0x181),
        userSelect: "none",
        flexShrink: "0",
      });
      const _0x273f9f = document[_0xed03ab(0xeb)]("span");
      ((_0x273f9f["textContent"] = _0xed03ab(0x1b8)),
        (_0x273f9f[_0xed03ab(0xd2)][_0xed03ab(0x105)] =
          _0xed03ab(0xce) +
          (_0x446e0e ? "14px" : _0xed03ab(0x1b6)) +
          ";\x20flex:\x201;\x20font-weight:\x20bold;"),
        _0xcd7436["appendChild"](_0x273f9f));
      const _0x2db5e6 = document[_0xed03ab(0xeb)](_0xed03ab(0x10c));
      ((_0x2db5e6[_0xed03ab(0xd2)][_0xed03ab(0xe3)] = "flex"),
        (_0x2db5e6[_0xed03ab(0xd2)][_0xed03ab(0xde)] = "8px"));
      const _0x3b809b = document["createElement"](_0xed03ab(0xdc));
      ((_0x3b809b["textContent"] = "—"),
        (_0x3b809b[_0xed03ab(0xd2)]["cssText"] =
          _0xed03ab(0x12f) +
          (_0x446e0e ? _0xed03ab(0xcd) : _0xed03ab(0x109)) +
          ";\x20padding:\x204px\x208px;"));
      const _0x33f127 = document[_0xed03ab(0xeb)](_0xed03ab(0xdc));
      ((_0x33f127["textContent"] = "✕"),
        (_0x33f127[_0xed03ab(0xd2)][_0xed03ab(0x105)] =
          _0xed03ab(0x134) + (_0x446e0e ? _0xed03ab(0x109) : "12px") + ";"),
        _0x2db5e6["appendChild"](_0x3b809b),
        _0x2db5e6[_0xed03ab(0x110)](_0x33f127),
        _0xcd7436[_0xed03ab(0x110)](_0x2db5e6));
      const _0x103133 = document[_0xed03ab(0xeb)](_0xed03ab(0x10c));
      ((_0x103133["id"] = _0xed03ab(0x10e)),
        Object[_0xed03ab(0x1ba)](_0x103133[_0xed03ab(0xd2)], {
          flex: "1",
          overflowY: "auto",
          padding: _0x446e0e ? "8px" : _0xed03ab(0x1d8),
          backgroundColor: "#f9fafb",
          minHeight: _0xed03ab(0x1bc),
        }));
      const _0x5db76c = document["createElement"](_0xed03ab(0x10c));
      Object[_0xed03ab(0x1ba)](_0x5db76c[_0xed03ab(0xd2)], {
        position: _0xed03ab(0x14d),
        top: "0",
        display: _0xed03ab(0x149),
        alignItems: _0xed03ab(0xdf),
        width: _0xed03ab(0x1a8),
        backgroundColor: _0xed03ab(0x1d6),
        marginBottom: _0x446e0e ? _0xed03ab(0xff) : "12px",
        gap: _0xed03ab(0x113),
        height: "40px",
      });
      const _0x5e585e = document["createElement"](_0xed03ab(0xb9));
      ((_0x5e585e["type"] = _0xed03ab(0xb8)),
        (_0x5e585e[_0xed03ab(0xf8)] = _0xed03ab(0x103)),
        (_0x5e585e[_0xed03ab(0xd2)][_0xed03ab(0x105)] = _0xed03ab(0x161)));
      const _0x1a8ba8 = document[_0xed03ab(0xeb)](_0xed03ab(0x122));
      ((_0x1a8ba8[_0xed03ab(0x17e)] = "✕"),
        (_0x1a8ba8[_0xed03ab(0xd2)][_0xed03ab(0x105)] =
          "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20padding:\x200\x2012px\x20!important;\x20background:\x20#e5e7eb\x20!important;\x20border:\x201px\x20solid\x20#ccc\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-left:\x20none\x20!important;\x20border-radius:\x200\x208px\x208px\x200\x20!important;\x20cursor:\x20pointer\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20width:\x2040px\x20!important;\x20height:\x2040px\x20!important;\x20font-size:\x2014px\x20!important;\x20line-height:\x2040px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box\x20!important;\x20margin:\x200\x20!important;\x20display:\x20flex\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20align-items:\x20center\x20!important;\x20justify-content:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20"),
        _0x5db76c["appendChild"](_0x5e585e),
        _0x5db76c[_0xed03ab(0x110)](_0x1a8ba8));
      const _0x2f1a38 = document[_0xed03ab(0xeb)]("div");
      ((_0x2f1a38["id"] = _0xed03ab(0xbe)),
        (_0x2f1a38[_0xed03ab(0xd2)][_0xed03ab(0x105)] =
          "display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x20" +
          (_0x446e0e ? "6px" : _0xed03ab(0xff)) +
          ";"),
        _0x103133["appendChild"](_0x5db76c),
        _0x103133[_0xed03ab(0x110)](_0x2f1a38),
        _0x5d22a2[_0xed03ab(0x110)](_0xcd7436),
        _0x5d22a2[_0xed03ab(0x110)](_0x103133));
      const _0x46cb33 = document[_0xed03ab(0xeb)](_0xed03ab(0x10c));
      return (
        Object[_0xed03ab(0x1ba)](_0x46cb33[_0xed03ab(0xd2)], {
          position: _0xed03ab(0xcc),
          bottom: "0",
          right: "0",
          width: _0x446e0e ? "20px" : _0xed03ab(0x192),
          height: _0x446e0e ? _0xed03ab(0x107) : _0xed03ab(0x192),
          cursor: _0xed03ab(0xe9),
          background:
            "linear-gradient(135deg,\x20transparent\x2050%,\x20#4b4bfF\x2050%)",
          borderBottomRightRadius: _0x446e0e ? "8px" : _0xed03ab(0x1d8),
        }),
        _0x5d22a2[_0xed03ab(0x110)](_0x46cb33),
        document[_0xed03ab(0x120)]["appendChild"](_0x5d22a2),
        {
          container: _0x5d22a2,
          header: _0xcd7436,
          content: _0x103133,
          searchBar: _0x5e585e,
          clearBtn: _0x1a8ba8,
          resultsWrap: _0x2f1a38,
          minimizeBtn: _0x3b809b,
          hideBtn: _0x33f127,
          resizeHandle: _0x46cb33,
        }
      );
    }
    function _0x1ae41c() {
      const _0x4862f9 = _0x23682d,
        _0x28489d = document[_0x4862f9(0xeb)]("button");
      _0x28489d["id"] = _0x4862f9(0x17f);
      const _0x90e82b = document["createElement"](_0x4862f9(0x1a4));
      return (
        (_0x90e82b[_0x4862f9(0x126)] = _0x4862f9(0x15f)),
        (_0x90e82b[_0x4862f9(0x138)] = "DitHack"),
        (_0x90e82b[_0x4862f9(0xd2)][_0x4862f9(0x105)] = _0x4862f9(0x147)),
        _0x28489d["appendChild"](_0x90e82b),
        (_0x28489d[_0x4862f9(0xd2)][_0x4862f9(0x105)] = _0x4862f9(0xd0)),
        _0x28489d[_0x4862f9(0x16d)](_0x4862f9(0x1c7), function () {
          const _0x8ce789 = _0x4862f9;
          _0x28489d[_0x8ce789(0xd2)][_0x8ce789(0x1ac)] = "scale(0.95)";
        }),
        _0x28489d["addEventListener"](_0x4862f9(0x171), function () {
          const _0x2c04f8 = _0x4862f9;
          _0x28489d[_0x2c04f8(0xd2)]["transform"] = "scale(1)";
        }),
        (_0x28489d["onclick"] = function () {
          const _0x348c7a = _0x4862f9,
            _0x3a5f17 = document[_0x348c7a(0x18b)](_0x348c7a(0x17d));
          _0x3a5f17 &&
            ((_0x3a5f17[_0x348c7a(0xd2)][_0x348c7a(0xe3)] = _0x348c7a(0x149)),
            (_0x28489d[_0x348c7a(0xd2)][_0x348c7a(0x146)] = "0"));
        }),
        document[_0x4862f9(0x120)][_0x4862f9(0x110)](_0x28489d),
        _0x28489d
      );
    }
    async function _0x247ccd(_0x3ab427) {
      const _0x22ad6c = _0x23682d;
      try {
        const _0x5f26f6 = await fetch(
          "https://api-dithack.up.railway.app/quizizz?pin=" +
            encodeURIComponent(_0x3ab427),
          {
            headers: {
              Authorization:
                _0x22ad6c(0x183) + localStorage["getItem"](_0x22ad6c(0x108)),
            },
          },
        );
        if (!_0x5f26f6["ok"]) return null;
        const _0x4c063c = await _0x5f26f6[_0x22ad6c(0x1af)]();
        if (!_0x4c063c) return null;
        return _0x4c063c;
      } catch (_0x1ede64) {
        return (console[_0x22ad6c(0x114)](_0x22ad6c(0x1d1), _0x1ede64), null);
      }
    }
    async function _0x8b6d13(_0x3fe8aa) {
      const _0x48a002 = _0x23682d;
      try {
        const _0x339e73 = await fetch(
          _0x48a002(0x185) + encodeURIComponent(_0x3fe8aa),
          {
            headers: {
              Authorization:
                _0x48a002(0x183) + localStorage[_0x48a002(0x190)]("auth"),
            },
          },
        );
        if (!_0x339e73["ok"]) return null;
        const _0xedf963 = await _0x339e73[_0x48a002(0x1af)]();
        if (
          !_0xedf963 ||
          (_0xedf963[_0x48a002(0x1c4)] &&
            _0xedf963["answers"]["length"] === 0x0)
        )
          return null;
        return _0xedf963;
      } catch (_0x5842eb) {
        return (console["error"](_0x48a002(0xb5), _0x5842eb), null);
      }
    }
    function _0x18803a(_0x325e87) {
      const _0x25f4df = _0x23682d;
      if (!_0x325e87) return null;
      if (
        _0x325e87[_0x25f4df(0x1c6)] !== undefined &&
        Array[_0x25f4df(0xdd)](_0x325e87["answers"])
      )
        return _0x325e87[_0x25f4df(0x1c4)][_0x25f4df(0x187)]((_0x59e980) => {
          const _0x3e9a99 = _0x25f4df,
            _0x300a56 = _0x59e980["question"] || "";
          let _0x239814 = null;
          if (
            Array[_0x3e9a99(0xdd)](_0x59e980[_0x3e9a99(0x19c)]) &&
            _0x59e980[_0x3e9a99(0x19c)][_0x3e9a99(0x144)] > 0x0
          ) {
            const _0x51740a = _0x59e980[_0x3e9a99(0x19c)]["find"](
              (_0x5a67f6) => _0x5a67f6 && _0x5a67f6[_0x3e9a99(0xbc)],
            );
            if (_0x51740a) _0x239814 = _0x51740a[_0x3e9a99(0xbc)];
          } else
            _0x59e980[_0x3e9a99(0x19c)] &&
              _0x59e980["media"][_0x3e9a99(0xbc)] &&
              (_0x239814 = _0x59e980[_0x3e9a99(0x19c)][_0x3e9a99(0xbc)]);
          const _0x51cdd6 = Array[_0x3e9a99(0xdd)](_0x59e980[_0x3e9a99(0x1b2)])
              ? _0x59e980[_0x3e9a99(0x1b2)]
              : [_0x59e980[_0x3e9a99(0x1b2)]],
            _0x45c635 =
              _0x59e980[_0x3e9a99(0x198)] === _0x3e9a99(0x13f) ||
              _0x59e980[_0x3e9a99(0x173)];
          let _0x56449e = [];
          return (
            _0x45c635
              ? (_0x56449e = (_0x59e980[_0x3e9a99(0xfc)] || [])[
                  _0x3e9a99(0x187)
                ]((_0x227697) => ({
                  text: _0x227697[_0x3e9a99(0xb8)] || "",
                  mediaUrl: _0x975a39(_0x227697),
                })))
              : (_0x56449e = _0x51cdd6[_0x3e9a99(0x187)]((_0x3a071a) => {
                  const _0x4785f0 = _0x3e9a99,
                    _0x46c779 =
                      _0x59e980[_0x4785f0(0xfc)] &&
                      _0x59e980[_0x4785f0(0xfc)][_0x3a071a];
                  if (!_0x46c779) return null;
                  return {
                    text: _0x46c779[_0x4785f0(0xb8)] || "",
                    mediaUrl: _0x975a39(_0x46c779),
                  };
                })[_0x3e9a99(0x13b)](Boolean)),
            {
              question: _0x300a56,
              questionMedia: _0x239814,
              answers: _0x56449e,
              type: _0x59e980["type"] || "MCQ",
              layout: _0x59e980[_0x3e9a99(0x158)] || null,
              multiAnswer: _0x51cdd6[_0x3e9a99(0x144)] > 0x1,
              isBlank: _0x45c635,
            }
          );
        });
      let _0x42b080 = null;
      if (
        _0x325e87[_0x25f4df(0xc2)] &&
        _0x325e87[_0x25f4df(0xc2)][_0x25f4df(0x1c4)]
      )
        _0x42b080 = _0x325e87[_0x25f4df(0xc2)][_0x25f4df(0x1c4)];
      else {
        if (Array[_0x25f4df(0xdd)](_0x325e87["data"]))
          _0x42b080 = _0x325e87[_0x25f4df(0xc2)];
        else {
          if (Array[_0x25f4df(0xdd)](_0x325e87[_0x25f4df(0x1c4)]))
            _0x42b080 = _0x325e87["answers"];
          else {
            if (Array["isArray"](_0x325e87)) _0x42b080 = _0x325e87;
          }
        }
      }
      if (_0x42b080)
        return _0x42b080["map"]((_0x3b4981) => {
          const _0x3a6905 = _0x25f4df,
            _0xdea6be =
              (_0x3b4981[_0x3a6905(0x106)] &&
                (_0x3b4981[_0x3a6905(0x106)][_0x3a6905(0xb8)] ||
                  (_0x3b4981["question"][_0x3a6905(0x132)] &&
                    _0x3b4981["question"][_0x3a6905(0x132)][
                      _0x3a6905(0xb8)
                    ]))) ||
              "";
          let _0x1e705c = null;
          if (
            _0x3b4981[_0x3a6905(0x106)] &&
            _0x3b4981[_0x3a6905(0x106)]["image"]
          )
            _0x1e705c = _0x3b4981[_0x3a6905(0x106)]["image"];
          else {
            if (
              _0x3b4981["question"] &&
              _0x3b4981[_0x3a6905(0x106)][_0x3a6905(0x19c)]
            ) {
              const _0x4652b8 = Array[_0x3a6905(0xdd)](
                _0x3b4981[_0x3a6905(0x106)][_0x3a6905(0x19c)],
              )
                ? _0x3b4981["question"][_0x3a6905(0x19c)]["find"](
                    (_0xdf159) => _0xdf159 && _0xdf159["url"],
                  )
                : _0x3b4981[_0x3a6905(0x106)][_0x3a6905(0x19c)];
              if (_0x4652b8 && _0x4652b8[_0x3a6905(0xbc)])
                _0x1e705c = _0x4652b8["url"];
            } else {
              if (
                _0x3b4981["question"] &&
                _0x3b4981[_0x3a6905(0x106)][_0x3a6905(0x132)] &&
                _0x3b4981[_0x3a6905(0x106)][_0x3a6905(0x132)][_0x3a6905(0x19c)]
              ) {
                const _0x4118bf =
                  _0x3b4981[_0x3a6905(0x106)]["structure"][_0x3a6905(0x19c)];
                if (_0x4118bf && _0x4118bf["url"])
                  _0x1e705c = _0x4118bf[_0x3a6905(0xbc)];
              }
            }
          }
          const _0x887a04 = (_0x3b4981[_0x3a6905(0x1c4)] || [])[
            _0x3a6905(0x187)
          ]((_0x36b969) => ({
            text: _0x36b969["text"] || "",
            mediaUrl: _0x975a39(_0x36b969),
          }));
          return {
            question: _0xdea6be,
            questionMedia: _0x1e705c,
            answers: _0x887a04,
            type: _0x3a6905(0xcf),
            isBlank: ![],
          };
        });
      return null;
    }
    function _0x975a39(_0x3d936c) {
      const _0x859ec0 = _0x23682d;
      if (!_0x3d936c) return null;
      if (
        _0x3d936c[_0x859ec0(0x150)] &&
        typeof _0x3d936c[_0x859ec0(0x150)] === _0x859ec0(0x1b3)
      )
        return _0x3d936c[_0x859ec0(0x150)];
      if (_0x3d936c[_0x859ec0(0x19c)]) {
        if (typeof _0x3d936c[_0x859ec0(0x19c)] === _0x859ec0(0x1b3))
          return _0x3d936c[_0x859ec0(0x19c)];
        if (_0x3d936c["media"]["url"])
          return _0x3d936c[_0x859ec0(0x19c)]["url"];
        if (Array[_0x859ec0(0xdd)](_0x3d936c["media"])) {
          const _0x4e7e92 = _0x3d936c[_0x859ec0(0x19c)][_0x859ec0(0x13c)](
            (_0x25756a) => _0x25756a && _0x25756a["url"],
          );
          if (_0x4e7e92) return _0x4e7e92[_0x859ec0(0xbc)];
        }
      }
      return null;
    }
    function _0x177ce8(_0x583a42) {
      const _0xb6686b = _0x23682d;
      if (!_0x583a42) return "";
      const _0x56dce7 = document[_0xb6686b(0xeb)]("div");
      return (
        (_0x56dce7["innerHTML"] = _0x583a42),
        _0x56dce7[_0xb6686b(0x193)](
          "script[type=\x22math/tex\x22],\x20script[type=\x22math/asciimath\x22]",
        )[_0xb6686b(0x14a)]((_0x18215b) => _0x18215b[_0xb6686b(0x1d4)]()),
        _0x56dce7[_0xb6686b(0x193)]("blank")[_0xb6686b(0x14a)]((_0x27a350) => {
          const _0x307c34 = _0xb6686b;
          let _0x540f6e = _0x27a350["previousSibling"];
          while (_0x540f6e) {
            const _0x2065d4 = _0x540f6e;
            _0x540f6e = _0x540f6e[_0x307c34(0x118)];
            if (
              _0x2065d4["nodeName"] === "BR" ||
              (_0x2065d4[_0x307c34(0x1ce)] === Node[_0x307c34(0x13a)] &&
                _0x2065d4[_0x307c34(0x17e)][_0x307c34(0x1ae)]() === "")
            )
              _0x2065d4[_0x307c34(0x1d4)]();
            else break;
          }
          _0x27a350["remove"]();
        }),
        _0x56dce7[_0xb6686b(0x193)](_0xb6686b(0x195))["forEach"]((_0x4da6e8) =>
          _0x4da6e8["remove"](),
        ),
        _0x56dce7["querySelectorAll"](_0xb6686b(0x14b))[_0xb6686b(0x14a)](
          (_0x4726fa) => {
            const _0x510101 = _0xb6686b;
            ((_0x4726fa["style"][_0x510101(0xc5)] = _0x510101(0x164)),
              (_0x4726fa["style"][_0x510101(0xe3)] = _0x510101(0xda)));
          },
        ),
        _0x56dce7[_0xb6686b(0x193)](_0xb6686b(0x189))[_0xb6686b(0x14a)](
          (_0x93206b) => {
            const _0x4bfd49 = _0xb6686b;
            ((_0x93206b[_0x4bfd49(0xd2)][_0x4bfd49(0xe3)] = "inline-block"),
              (_0x93206b[_0x4bfd49(0xd2)][_0x4bfd49(0xf6)] = "0\x200.1em"),
              (_0x93206b[_0x4bfd49(0xd2)][_0x4bfd49(0x1b9)] =
                _0x4bfd49(0x175)));
          },
        ),
        _0x56dce7[_0xb6686b(0xfb)]
      );
    }
    function _0x4ed597(
      _0x2d03a9,
      _0x4f1082 = "",
      _0x3294cc = _0x23682d(0x180),
    ) {
      const _0x3c6aab = _0x23682d,
        _0x47eea4 = document[_0x3c6aab(0x18b)](_0x3c6aab(0xbe));
      if (!_0x47eea4) return;
      _0x47eea4["innerHTML"] = "";
      if (!_0x2d03a9 || _0x2d03a9[_0x3c6aab(0x144)] === 0x0) {
        _0x47eea4["innerHTML"] =
          "<div\x20style=\x22text-align:center;\x20color:#666;\x20padding:20px;\x22>Belum\x20ada\x20data\x20jawaban</div>";
        return;
      }
      let _0x2d3457 = _0x2d03a9;
      if (_0x4f1082) {
        const _0x2afbf7 = _0x4f1082[_0x3c6aab(0x159)]();
        _0x2d3457 = _0x2d03a9[_0x3c6aab(0x13b)]((_0x49d40b) => {
          const _0xf0feec = _0x3c6aab,
            _0x3f4219 = _0x49d40b[_0xf0feec(0x106)]
              ["replace"](/<[^>]*>/g, "")
              [_0xf0feec(0x159)](),
            _0x17bd10 = _0x49d40b[_0xf0feec(0x1c4)]
              ["map"]((_0xf5c3d8) => _0xf5c3d8[_0xf0feec(0xb8)])
              ["join"]("\x20")
              ["toLowerCase"]();
          return (
            _0x3f4219[_0xf0feec(0x162)](_0x2afbf7) ||
            _0x17bd10[_0xf0feec(0x162)](_0x2afbf7)
          );
        });
      }
      if (_0x2d3457[_0x3c6aab(0x144)] === 0x0) {
        _0x47eea4["innerHTML"] =
          "<div\x20style=\x22text-align:center;\x20color:#666;\x20padding:20px;\x22>Tidak\x20ada\x20hasil\x20pencarian</div>";
        return;
      }
      _0x2d3457[_0x3c6aab(0x14a)]((_0x1d77a5, _0x2c0c64) => {
        const _0x4b24af = _0x3c6aab,
          _0x565f6a = document[_0x4b24af(0xeb)](_0x4b24af(0x10c));
        _0x565f6a["style"]["cssText"] =
          _0x4b24af(0xb7) + _0x3294cc + _0x4b24af(0xe8);
        let _0xa90cc0 = "";
        if (_0x1d77a5["type"] === _0x4b24af(0x1ad))
          _0xa90cc0 = _0x4b24af(0x135);
        else {
          if (_0x1d77a5[_0x4b24af(0x198)] === _0x4b24af(0x13f))
            _0xa90cc0 = _0x4b24af(0x19b);
          else {
            if (
              _0x1d77a5[_0x4b24af(0x158)] === "TRUE_FALSE" ||
              _0x1d77a5[_0x4b24af(0x198)] === _0x4b24af(0x11b)
            )
              _0xa90cc0 = _0x4b24af(0x1b1);
            else
              _0x1d77a5[_0x4b24af(0x198)] === _0x4b24af(0x17a) &&
                _0x1d77a5[_0x4b24af(0x16b)] &&
                (_0xa90cc0 = _0x4b24af(0x135));
          }
        }
        const _0x21df95 = _0x1d77a5[_0x4b24af(0x10a)]
          ? "<img\x20src=\x22" +
            _0x1d77a5[_0x4b24af(0x10a)] +
            "\x22\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20style=\x22max-width:100%;\x20border-radius:8px;\x20margin-top:8px;\x20display:block;\x22\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20onerror=\x22this.style.display=\x27none\x27\x22>"
          : "";
        let _0x199e3d = "";
        _0x1d77a5[_0x4b24af(0x1c4)][_0x4b24af(0x14a)]((_0x51564e) => {
          const _0xb39275 = _0x4b24af;
          let _0x3b8390 = "";
          (_0x51564e["mediaUrl"] &&
            (_0x3b8390 +=
              _0xb39275(0xec) + _0x51564e["mediaUrl"] + _0xb39275(0xaf)),
            _0x51564e["text"] &&
              (_0x3b8390 +=
                _0xb39275(0x148) +
                _0x177ce8(_0x51564e[_0xb39275(0xb8)]) +
                _0xb39275(0x142)),
            _0x3b8390 &&
              (_0x199e3d += _0xb39275(0x1cb) + _0x3b8390 + _0xb39275(0x142)));
        });
        !_0x199e3d && (_0x199e3d = _0x4b24af(0xe5));
        ((_0x565f6a[_0x4b24af(0xfb)] =
          "\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:14px;\x20font-weight:600;\x20color:#111;\x20margin-bottom:8px;\x20word-wrap:break-word;\x20overflow-wrap:break-word;\x20overflow:hidden;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22background:#e5e7eb;\x20padding:2px\x206px;\x20border-radius:4px;\x20margin-right:5px;\x20font-size:12px;\x22>" +
          (_0x2c0c64 + 0x1) +
          _0x4b24af(0x12a) +
          _0xa90cc0 +
          _0x4b24af(0x16f) +
          _0x177ce8(_0x1d77a5[_0x4b24af(0x106)]) +
          _0x4b24af(0x12a) +
          _0x21df95 +
          _0x4b24af(0x133) +
          _0x199e3d +
          _0x4b24af(0x191)),
          _0x565f6a["querySelectorAll"](_0x4b24af(0x124))["forEach"](
            (_0x5cc1ad) => {
              const _0x59821d = _0x4b24af;
              _0x5cc1ad[_0x59821d(0x104)](_0x59821d(0xf2), "1");
            },
          ),
          _0x47eea4[_0x4b24af(0x110)](_0x565f6a));
        if (!document[_0x4b24af(0x18b)](_0x4b24af(0xc1))) {
          const _0x2542f6 = document["createElement"](_0x4b24af(0xed));
          ((_0x2542f6["id"] = "dithack-katex-css"),
            (_0x2542f6[_0x4b24af(0xe0)] = _0x4b24af(0x1b0)),
            (_0x2542f6[_0x4b24af(0x10b)] =
              "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css"),
            document[_0x4b24af(0x18f)][_0x4b24af(0x110)](_0x2542f6));
        }
        if (!document[_0x4b24af(0x18b)](_0x4b24af(0x1be))) {
          const _0x454e56 = document[_0x4b24af(0xeb)]("style");
          ((_0x454e56["id"] = _0x4b24af(0x1be)),
            (_0x454e56["textContent"] = _0x4b24af(0xd9)),
            document["head"][_0x4b24af(0x110)](_0x454e56));
        }
      });
    }
    function _0x27293d(_0x1df26c = "") {
      const _0x19b744 = _0x18803a(_0x18b08f);
      _0x4ed597(_0x19b744, _0x1df26c, "#4b4bfF");
    }
    function _0x393a0c(_0x34adb9 = "") {
      const _0x4d9bed = _0x18803a(_0x18b08f);
      _0x4ed597(_0x4d9bed, _0x34adb9, "#ff6b35");
    }
    function _0x1db660(_0x3994e4) {
      const _0x4487ee = _0x23682d,
        _0x481b80 = document[_0x4487ee(0xeb)](_0x4487ee(0x10c));
      _0x481b80[_0x4487ee(0xd2)][_0x4487ee(0x105)] = _0x4487ee(0x167);
      const _0x2f10de = document[_0x4487ee(0xeb)]("button");
      ((_0x2f10de[_0x4487ee(0x17e)] = _0x4487ee(0x15e)),
        (_0x2f10de["dataset"][_0x4487ee(0x198)] = _0x4487ee(0x117)),
        (_0x2f10de[_0x4487ee(0xd2)]["cssText"] =
          "flex:1;\x20padding:10px;\x20background:#4b4bfF;\x20color:white;\x20border:none;\x20border-radius:8px;\x20cursor:pointer;\x20font-size:14px;\x20font-weight:bold;"));
      const _0x5c6755 = document[_0x4487ee(0xeb)](_0x4487ee(0x122));
      ((_0x5c6755[_0x4487ee(0x17e)] = _0x4487ee(0x184)),
        (_0x5c6755[_0x4487ee(0x11e)][_0x4487ee(0x198)] = _0x4487ee(0x145)),
        (_0x5c6755[_0x4487ee(0xd2)][_0x4487ee(0x105)] =
          "flex:1;\x20padding:10px;\x20background:#ccc;\x20color:#333;\x20border:none;\x20border-radius:8px;\x20cursor:pointer;\x20font-size:14px;\x20font-weight:bold;"),
        _0x481b80[_0x4487ee(0x110)](_0x2f10de),
        _0x481b80["appendChild"](_0x5c6755));
      function _0x42e8eb(_0x3e3966) {
        const _0x59b0a8 = _0x4487ee;
        ((_0x3e769f = _0x3e3966),
          _0x3e3966 === _0x59b0a8(0x117)
            ? ((_0x2f10de[_0x59b0a8(0xd2)][_0x59b0a8(0xc8)] = _0x59b0a8(0x180)),
              (_0x2f10de[_0x59b0a8(0xd2)][_0x59b0a8(0x1b7)] = _0x59b0a8(0x14c)),
              (_0x5c6755[_0x59b0a8(0xd2)][_0x59b0a8(0xc8)] = _0x59b0a8(0x153)),
              (_0x5c6755[_0x59b0a8(0xd2)][_0x59b0a8(0x1b7)] = _0x59b0a8(0xd5)),
              (_0x6d14b2[_0x59b0a8(0xf8)] = _0x59b0a8(0x125)))
            : ((_0x5c6755[_0x59b0a8(0xd2)]["background"] = _0x59b0a8(0x18d)),
              (_0x5c6755[_0x59b0a8(0xd2)][_0x59b0a8(0x1b7)] = _0x59b0a8(0x14c)),
              (_0x2f10de["style"][_0x59b0a8(0xc8)] = _0x59b0a8(0x153)),
              (_0x2f10de[_0x59b0a8(0xd2)][_0x59b0a8(0x1b7)] = _0x59b0a8(0xd5)),
              (_0x6d14b2[_0x59b0a8(0xf8)] = _0x59b0a8(0x1a3))));
      }
      ((_0x2f10de[_0x4487ee(0xe1)] = () => _0x42e8eb("quizizz")),
        (_0x5c6755["onclick"] = () => _0x42e8eb(_0x4487ee(0x145))));
      const _0x6d14b2 = document["createElement"](_0x4487ee(0xb9));
      ((_0x6d14b2[_0x4487ee(0x198)] = _0x4487ee(0xb8)),
        (_0x6d14b2["id"] = _0x4487ee(0xd1)),
        (_0x6d14b2["placeholder"] = _0x4487ee(0x125)),
        (_0x6d14b2[_0x4487ee(0xd2)][_0x4487ee(0x105)] = _0x4487ee(0xca)));
      const _0x139044 = document[_0x4487ee(0xeb)]("button");
      return (
        (_0x139044["id"] = "quizizz-fetch-btn"),
        (_0x139044[_0x4487ee(0x17e)] = _0x4487ee(0x19a)),
        (_0x139044[_0x4487ee(0xd2)]["cssText"] = _0x4487ee(0x179)),
        (_0x139044["onclick"] = async () => {
          const _0x4fc21d = _0x4487ee,
            _0x549d7e = _0x6d14b2[_0x4fc21d(0x18a)]["trim"]();
          if (!_0x549d7e) return;
          const _0x517664 = document[_0x4fc21d(0x18b)]("quizizz-results");
          _0x517664["innerHTML"] =
            "<div\x20style=\x22text-align:center;\x20color:#666;\x20padding:20px;\x22>⏳\x20Memuat\x20data...</div>";
          if (_0x3e769f === _0x4fc21d(0x117)) {
            _0x18b08f = await _0x247ccd(_0x549d7e);
            const _0x38d248 = _0x18803a(_0x18b08f);
            _0x38d248 && _0x38d248[_0x4fc21d(0x144)] > 0x0
              ? _0x4ed597(_0x38d248, "", _0x4fc21d(0x180))
              : (_0x517664[_0x4fc21d(0xfb)] = _0x4fc21d(0xee));
          } else {
            _0x18b08f = await _0x8b6d13(_0x549d7e);
            const _0x1765eb = _0x18803a(_0x18b08f);
            _0x1765eb && _0x1765eb[_0x4fc21d(0x144)] > 0x0
              ? _0x4ed597(_0x1765eb, "", _0x4fc21d(0x18d))
              : (_0x517664["innerHTML"] = _0x4fc21d(0xee));
          }
        }),
        {
          gameTypeSelector: _0x481b80,
          pinInput: _0x6d14b2,
          fetchBtn: _0x139044,
        }
      );
    }
    async function _0x29ea5d() {
      const _0xa782d0 = _0x23682d,
        {
          container: _0x49ad09,
          header: _0xb54a34,
          content: _0x117ab2,
          searchBar: _0x2451c1,
          clearBtn: _0x380f70,
          resultsWrap: _0x215e30,
          minimizeBtn: _0x29f1c9,
          hideBtn: _0x449c61,
          resizeHandle: _0x1fd124,
        } = _0x5f336d();
      _0x1ae41c();
      let _0x25780b = "";
      const _0x5473ed = window[_0xa782d0(0xc6)]["hostname"],
        _0x3002fa = _0x5473ed[_0xa782d0(0x162)](_0xa782d0(0x117)),
        _0x2867e1 = new URLSearchParams(
          window[_0xa782d0(0xc6)][_0xa782d0(0xd3)],
        ),
        _0x230c4d =
          _0x2867e1[_0xa782d0(0x16a)](_0xa782d0(0xe6)) ||
          _0x2867e1[_0xa782d0(0x16a)](_0xa782d0(0xbf));
      if (_0x230c4d && _0x3002fa) _0x25780b = _0x230c4d;
      else {
        if (_0x3002fa) {
          const _0x3f9418 = document["querySelector"](_0xa782d0(0x163));
          _0x3f9418 &&
            (_0x25780b =
              _0x3f9418[_0xa782d0(0x17e)] ||
              _0x3f9418[_0xa782d0(0x18c)](_0xa782d0(0xd7)) ||
              "");
        }
      }
      if (!_0x25780b || _0x25780b["length"] < 0x4) {
        const _0x3eea47 = document["createElement"](_0xa782d0(0x10c));
        _0x3eea47[_0xa782d0(0xd2)][_0xa782d0(0x105)] =
          "padding:20px;\x20text-align:center;";
        const {
          gameTypeSelector: _0x57e691,
          pinInput: _0x33d345,
          fetchBtn: _0x55324a,
        } = _0x1db660(_0x3eea47);
        (_0x3eea47[_0xa782d0(0x110)](_0x57e691),
          _0x3eea47[_0xa782d0(0x110)](_0x33d345),
          _0x3eea47[_0xa782d0(0x110)](_0x55324a),
          _0x215e30[_0xa782d0(0x110)](_0x3eea47));
      } else {
        const _0x44b236 = document[_0xa782d0(0x18b)](_0xa782d0(0xbe));
        ((_0x44b236[_0xa782d0(0xfb)] = _0xa782d0(0xbd)),
          (_0x18b08f = await _0x247ccd(_0x25780b)));
        const _0xf33ffb = _0x18803a(_0x18b08f);
        if (_0xf33ffb && _0xf33ffb[_0xa782d0(0x144)] > 0x0)
          _0x4ed597(_0xf33ffb, "", _0xa782d0(0x180));
        else {
          _0x215e30[_0xa782d0(0xfb)] = _0xa782d0(0x18e);
          const _0x45241e = document["createElement"]("div");
          _0x45241e[_0xa782d0(0xd2)][_0xa782d0(0x105)] = _0xa782d0(0x140);
          const {
            gameTypeSelector: _0xe03529,
            pinInput: _0x468c15,
            fetchBtn: _0x319eee,
          } = _0x1db660(_0x45241e);
          (_0x45241e[_0xa782d0(0x110)](_0xe03529),
            _0x45241e[_0xa782d0(0x110)](_0x468c15),
            _0x45241e[_0xa782d0(0x110)](_0x319eee),
            _0x215e30[_0xa782d0(0x110)](_0x45241e));
        }
      }
      (_0x2451c1["addEventListener"](_0xa782d0(0xb9), function () {
        const _0x528154 = _0xa782d0;
        if (!_0x18b08f) return;
        const _0x120c4f = this[_0x528154(0x18a)];
        _0x3e769f === _0x528154(0x145)
          ? _0x393a0c(_0x120c4f)
          : _0x27293d(_0x120c4f);
      }),
        _0x380f70[_0xa782d0(0x16d)](_0xa782d0(0x1c3), function () {
          const _0x36d2f4 = _0xa782d0;
          _0x2451c1[_0x36d2f4(0x18a)] = "";
          if (!_0x18b08f) return;
          _0x3e769f === "kahoot" ? _0x393a0c() : _0x27293d();
        }),
        (_0x29f1c9[_0xa782d0(0xe1)] = function () {
          const _0x4cbadd = _0xa782d0;
          _0x32edec = !_0x32edec;
          const _0x33880f = window[_0x4cbadd(0x1bd)] <= 0x300;
          _0x32edec
            ? ((_0x117ab2[_0x4cbadd(0xd2)][_0x4cbadd(0xe3)] = "none"),
              (_0x49ad09[_0x4cbadd(0xd2)][_0x4cbadd(0x1c8)] = _0x33880f
                ? _0x4cbadd(0xf1)
                : "44px"),
              (_0x29f1c9[_0x4cbadd(0x17e)] = "▢"))
            : ((_0x117ab2[_0x4cbadd(0xd2)][_0x4cbadd(0xe3)] = _0x4cbadd(0x11d)),
              (_0x49ad09[_0x4cbadd(0xd2)][_0x4cbadd(0x1c8)] = _0x33880f
                ? _0x4cbadd(0x166)
                : _0x4cbadd(0x1a1)),
              (_0x49ad09[_0x4cbadd(0xd2)][_0x4cbadd(0xf7)] = _0x33880f
                ? _0x4cbadd(0xc0)
                : _0x4cbadd(0x1a1)),
              (_0x29f1c9["textContent"] = "—"));
        }),
        (_0x449c61["onclick"] = function () {
          const _0x43bd9d = _0xa782d0;
          _0x49ad09[_0x43bd9d(0xd2)][_0x43bd9d(0xe3)] = _0x43bd9d(0x1d3);
          const _0x371ff9 = document[_0x43bd9d(0x18b)](_0x43bd9d(0x17f));
          if (_0x371ff9)
            _0x371ff9[_0x43bd9d(0xd2)][_0x43bd9d(0x146)] = _0x43bd9d(0x14e);
        }));
      let _0x477b50 = ![],
        _0x432bd7,
        _0x33c239;
      (_0xb54a34[_0xa782d0(0x16d)](_0xa782d0(0x1c1), function (_0x57942f) {
        const _0x13e1f1 = _0xa782d0;
        if (
          _0x57942f[_0x13e1f1(0x12d)] === _0x29f1c9 ||
          _0x57942f["target"] === _0x449c61
        )
          return;
        ((_0x477b50 = !![]),
          (_0x432bd7 =
            _0x57942f[_0x13e1f1(0x154)] - _0x49ad09[_0x13e1f1(0xbb)]),
          (_0x33c239 = _0x57942f[_0x13e1f1(0x176)] - _0x49ad09["offsetTop"]),
          (document[_0x13e1f1(0x120)][_0x13e1f1(0xd2)][_0x13e1f1(0x155)] =
            _0x13e1f1(0x1d3)));
      }),
        document[_0xa782d0(0x16d)](_0xa782d0(0x1a7), function (_0xd93212) {
          const _0x25a8a9 = _0xa782d0;
          if (!_0x477b50) return;
          ((_0x49ad09["style"][_0x25a8a9(0x143)] =
            _0xd93212[_0x25a8a9(0x154)] - _0x432bd7 + "px"),
            (_0x49ad09[_0x25a8a9(0xd2)][_0x25a8a9(0x1c5)] =
              _0xd93212["clientY"] - _0x33c239 + "px"),
            (_0x49ad09[_0x25a8a9(0xd2)]["right"] = _0x25a8a9(0x166)));
        }),
        document[_0xa782d0(0x16d)](_0xa782d0(0x127), function () {
          const _0x47dcba = _0xa782d0;
          ((_0x477b50 = ![]),
            (document[_0x47dcba(0x120)][_0x47dcba(0xd2)][_0x47dcba(0x155)] =
              _0x47dcba(0x166)));
        }),
        _0xb54a34[_0xa782d0(0x16d)](
          _0xa782d0(0x1c7),
          function (_0x46966f) {
            const _0xe63304 = _0xa782d0;
            if (
              _0x46966f[_0xe63304(0x12d)] === _0x29f1c9 ||
              _0x46966f["target"] === _0x449c61
            )
              return;
            const _0x351e4d = _0x46966f[_0xe63304(0x10d)][0x0];
            ((_0x477b50 = !![]),
              (_0x432bd7 = _0x351e4d["clientX"] - _0x49ad09[_0xe63304(0xbb)]),
              (_0x33c239 =
                _0x351e4d[_0xe63304(0x176)] - _0x49ad09[_0xe63304(0x112)]));
          },
          { passive: ![] },
        ),
        document["addEventListener"](
          _0xa782d0(0xea),
          function (_0x70850f) {
            const _0x291654 = _0xa782d0;
            if (!_0x477b50) return;
            _0x70850f[_0x291654(0x1d0)]();
            const _0x5bdc8f = _0x70850f["touches"][0x0];
            ((_0x49ad09[_0x291654(0xd2)][_0x291654(0x143)] =
              _0x5bdc8f[_0x291654(0x154)] - _0x432bd7 + "px"),
              (_0x49ad09[_0x291654(0xd2)][_0x291654(0x1c5)] =
                _0x5bdc8f[_0x291654(0x176)] - _0x33c239 + "px"),
              (_0x49ad09[_0x291654(0xd2)][_0x291654(0xe7)] = _0x291654(0x166)));
          },
          { passive: ![] },
        ),
        document[_0xa782d0(0x16d)](_0xa782d0(0x171), function () {
          _0x477b50 = ![];
        }));
      let _0xd775fa = ![],
        _0x253970,
        _0x3d6ad5,
        _0xcb656a,
        _0x5e0629;
      const _0x41f1d9 = 0xc8,
        _0x30e478 = 0xc8;
      (_0x1fd124[_0xa782d0(0x16d)](_0xa782d0(0x1c1), function (_0x579c82) {
        const _0x84bbe9 = _0xa782d0;
        (_0x579c82[_0x84bbe9(0x1d0)](),
          _0x579c82["stopPropagation"](),
          (_0xd775fa = !![]),
          (_0x253970 = _0x579c82[_0x84bbe9(0x154)]),
          (_0x3d6ad5 = _0x579c82[_0x84bbe9(0x176)]),
          (_0xcb656a = _0x49ad09["offsetWidth"]),
          (_0x5e0629 = _0x49ad09["offsetHeight"]),
          (document[_0x84bbe9(0x120)][_0x84bbe9(0xd2)][_0x84bbe9(0x155)] =
            "none"));
      }),
        document[_0xa782d0(0x16d)](_0xa782d0(0x1a7), function (_0x5077f9) {
          const _0x15c910 = _0xa782d0;
          if (!_0xd775fa) return;
          ((_0x49ad09[_0x15c910(0xd2)][_0x15c910(0x15a)] =
            Math[_0x15c910(0x169)](
              _0x41f1d9,
              _0xcb656a + (_0x5077f9["clientX"] - _0x253970),
            ) + "px"),
            (_0x49ad09[_0x15c910(0xd2)]["height"] =
              Math["max"](
                _0x30e478,
                _0x5e0629 + (_0x5077f9[_0x15c910(0x176)] - _0x3d6ad5),
              ) + "px"),
            (_0x49ad09[_0x15c910(0xd2)][_0x15c910(0xf7)] = _0x15c910(0x1d3)));
        }),
        document[_0xa782d0(0x16d)](_0xa782d0(0x127), function () {
          const _0x2ce9f2 = _0xa782d0;
          ((_0xd775fa = ![]),
            (document[_0x2ce9f2(0x120)][_0x2ce9f2(0xd2)][_0x2ce9f2(0x155)] =
              _0x2ce9f2(0x166)));
        }),
        _0x1fd124[_0xa782d0(0x16d)](
          _0xa782d0(0x1c7),
          function (_0xb3a2e) {
            const _0xf1a37c = _0xa782d0;
            (_0xb3a2e["preventDefault"](), _0xb3a2e[_0xf1a37c(0x199)]());
            const _0x2faaee = _0xb3a2e["touches"][0x0];
            ((_0xd775fa = !![]),
              (_0x253970 = _0x2faaee[_0xf1a37c(0x154)]),
              (_0x3d6ad5 = _0x2faaee["clientY"]),
              (_0xcb656a = _0x49ad09[_0xf1a37c(0x14f)]),
              (_0x5e0629 = _0x49ad09[_0xf1a37c(0x11f)]));
          },
          { passive: ![] },
        ),
        document["addEventListener"](
          _0xa782d0(0xea),
          function (_0x3775be) {
            const _0x5aa22c = _0xa782d0;
            if (!_0xd775fa) return;
            _0x3775be["preventDefault"]();
            const _0x48f849 = _0x3775be[_0x5aa22c(0x10d)][0x0];
            ((_0x49ad09[_0x5aa22c(0xd2)][_0x5aa22c(0x15a)] =
              Math["max"](
                _0x41f1d9,
                _0xcb656a + (_0x48f849[_0x5aa22c(0x154)] - _0x253970),
              ) + "px"),
              (_0x49ad09[_0x5aa22c(0xd2)][_0x5aa22c(0x1c8)] =
                Math[_0x5aa22c(0x169)](
                  _0x30e478,
                  _0x5e0629 + (_0x48f849[_0x5aa22c(0x176)] - _0x3d6ad5),
                ) + "px"),
              (_0x49ad09["style"][_0x5aa22c(0xf7)] = "none"));
          },
          { passive: ![] },
        ),
        document["addEventListener"](_0xa782d0(0x171), function () {
          _0xd775fa = ![];
        }));
    }
    (_0x143a20(), console[_0x23682d(0x15d)](_0x23682d(0x17b)));
  })());
function a0_0x5dd3() {
  const _0x3987d2 = [
    "touchend",
    "0\x206px\x2020px\x20rgba(0,0,0,0.3)",
    "ignoreAnswers",
    "https://api-dithack.up.railway.app/check/",
    "middle",
    "clientY",
    "mozRequestFullScreen",
    "dithack-license-message",
    "width:80%;\x20padding:10px;\x20background:#4b4bfF;\x20color:white;\x20border:none;\x20border-radius:8px;\x20cursor:pointer;\x20font-size:14px;",
    "quiz",
    "✅\x20DitHack\x20loaded!",
    "482230oyzVXk",
    "quizizz-hack-frame",
    "textContent",
    "quizizz-hack-toggle",
    "#4b4bfF",
    "move",
    "9QyBZDA",
    "Bearer\x20",
    "🎯\x20Kahoot",
    "https://api-dithack.up.railway.app/kahoot?link=",
    "906260mKitIK",
    "map",
    "Token\x20Anda",
    ".katex-display",
    "value",
    "getElementById",
    "getAttribute",
    "#ff6b35",
    "<div\x20style=\x22text-align:center;\x20color:#ef4444;\x20padding:20px;\x22>❌\x20Gagal\x20mengambil\x20data.\x20Coba\x20masukkan\x20PIN\x20manual.</div>",
    "head",
    "getItem",
    "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20",
    "15px",
    "querySelectorAll",
    "focusout",
    ".katex-mathml",
    "onfullscreenerror",
    "\x20!important;\x20border-radius:\x2010px\x20!important;\x20text-align:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20max-width:\x20350px\x20!important;\x20width:\x2090%\x20!important;\x20box-shadow:\x200\x204px\x2020px\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#ddd\x20!important;\x20height:\x20auto\x20!important;\x20min-height:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "type",
    "stopPropagation",
    "Ambil\x20Jawaban",
    "<span\x20style=\x22background:#ede9fe;\x20color:#7c3aed;\x20font-size:10px;\x20padding:1px\x205px;\x20border-radius:4px;\x20margin-left:4px;\x20font-weight:bold;\x22>ISIAN</span>",
    "media",
    "prototype",
    "fullscreenchange",
    "fixed",
    "36135yRGNFu",
    "500px",
    "\x20!important;\x20outline:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box\x20!important;\x20margin-bottom:\x20",
    "QuizID\x20Kahoot",
    "img",
    "Selamat\x20datang\x20",
    "onvisibilitychange",
    "mousemove",
    "100%",
    "dithack-license-input",
    "dithack-license-submit",
    "visibilitychange",
    "transform",
    "MSQ",
    "trim",
    "json",
    "stylesheet",
    "<span\x20style=\x22background:#dbeafe;\x20color:#1d4ed8;\x20font-size:10px;\x20padding:1px\x205px;\x20border-radius:4px;\x20margin-left:4px;\x20font-weight:bold;\x22>B/S</span>",
    "answer",
    "string",
    "reject",
    "#008800",
    "16px",
    "color",
    "DitHack!",
    "verticalAlign",
    "assign",
    "468oAaGIb",
    "200px",
    "innerWidth",
    "dithack-math-fix-style",
    "10px",
    "\x20!important;\x20text-align:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "mousedown",
    "11px",
    "click",
    "answers",
    "top",
    "success",
    "touchstart",
    "height",
    "44px",
    "2662136wsiLkR",
    "<div\x20style=\x22border:2px\x20solid\x20#22c55e;\x20border-radius:8px;\x20padding:8px\x2010px;\x20background:#f0fdf4;\x20margin-bottom:6px;\x20font-size:13px;\x20color:#10b981;\x20font-weight:bold;\x20word-wrap:break-word;\x20overflow-wrap:break-word;\x20box-sizing:border-box;\x20overflow:hidden;\x22>",
    "msRequestFullscreen",
    "focus",
    "nodeType",
    "resolve",
    "preventDefault",
    "Error\x20fetching\x20answers:",
    "space-between",
    "none",
    "remove",
    "calc(100%\x20-\x2020px)",
    "#f9fafb",
    "2166660pBfHiR",
    "12px",
    "\x20!important;\x20border-radius:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x20none\x20!important;\x20background:\x20#0066ff\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20white\x20!important;\x20font-size:\x20",
    "6px",
    "owner",
    "\x22\x20style=\x22width:100%;\x20height:auto;\x20max-height:160px;\x20object-fit:contain;\x20border-radius:6px;\x20margin-bottom:4px;\x20display:block;\x20box-sizing:border-box;\x22\x20onerror=\x22this.style.display=\x27none\x27\x22>",
    "requestFullscreen",
    "[License]\x20Validation\x20error:",
    "#fff",
    "webkitExitFullscreen",
    "97615BCNXPF",
    "Error\x20fetching\x20Kahoot\x20answers:",
    "Fullscreen\x20request\x20blocked",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20white;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding:\x2012px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x202px\x204px\x20rgba(0,0,0,0.1);\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-left:\x204px\x20solid\x20",
    "text",
    "input",
    "13px",
    "offsetLeft",
    "url",
    "<div\x20style=\x22text-align:center;\x20color:#666;\x20padding:20px;\x22>⏳\x20Memuat\x20data...</div>",
    "quizizz-results",
    "gamePin",
    "70vh",
    "dithack-katex-css",
    "data",
    "blur",
    "0\x208px",
    "overflow",
    "location",
    "[Bypass]\x20Mock\x20dimensions\x20set\x20to:\x20",
    "background",
    "column",
    "width:80%;\x20padding:10px;\x20border:1px\x20solid\x20#ccc;\x20border-radius:8px;\x20margin-bottom:10px;\x20font-size:14px;",
    "msExitFullscreen",
    "absolute",
    "18px",
    "font-size:\x20",
    "MCQ",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20fixed\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20bottom:\x2020px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20left:\x2020px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x2050%\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20cursor:\x20pointer\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20z-index:\x20999998\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20opacity:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20opacity\x200.3s\x20ease,\x20transform\x200.2s\x20ease\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2050px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x2050px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20flex\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20align-items:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20justify-content:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20",
    "quizizz-pin-input",
    "style",
    "search",
    "50px",
    "#333",
    "status",
    "data-pin",
    "fullscreenElement",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Sembunyikan\x20katex-mathml\x20(duplikat\x20teks)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20#quizizz-hack-frame\x20.katex-mathml\x20{\x20display:\x20none\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20katex-display:\x20inline\x20agar\x20menyatu\x20dengan\x20teks\x20soal\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20#quizizz-hack-frame\x20.katex-display\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20display:\x20inline-block\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20margin:\x200\x200.15em\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vertical-align:\x20middle\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20max-width:\x20100%\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20overflow:\x20hidden\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Kunci\x20fix\x20garis\x20akar:\x20.hide-tail\x20harus\x20overflow:hidden\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20#quizizz-hack-frame\x20.hide-tail\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20overflow:\x20hidden\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20display:\x20inline-block\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20SVG\x20akar:\x20width=\x22400em\x22\x20dihapus\x20di\x20JS,\x20pastikan\x20max-width\x20via\x20CSS\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20#quizizz-hack-frame\x20.katex\x20svg\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20max-width:\x20100%\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20width:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Pastikan\x20card\x20tidak\x20overflow\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20#quizizz-hack-frame\x20.katex\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20max-width:\x20100%\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "inline-block",
    "oncontextmenu",
    "span",
    "isArray",
    "gap",
    "stretch",
    "rel",
    "onclick",
    "visible",
    "display",
    "key",
    "<div\x20style=\x22color:#999;\x20font-size:12px;\x20font-style:italic;\x22>Tidak\x20ada\x20jawaban\x20tersedia</div>",
    "pin",
    "right",
    ";\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin-bottom:\x208px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20overflow:\x20hidden;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box;\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20100%;\x0a\x20\x20\x20\x20\x20\x20",
    "se-resize",
    "touchmove",
    "createElement",
    "<img\x20src=\x22",
    "link",
    "<div\x20style=\x22text-align:center;\x20color:#ef4444;\x20padding:20px;\x22>❌\x20Gagal\x20mengambil\x20data</div>",
    "resize",
    "\x20!important;\x20margin-top:\x20",
    "40px",
    "data-dithack-done",
    "fullscreenerror",
    "Enter",
    "contextmenu",
    "margin",
    "maxHeight",
    "placeholder",
    "color:\x20#333\x20!important;\x20margin:\x200\x200\x20",
    "mozExitFullScreen",
    "innerHTML",
    "options",
    "visibilityState",
    "call",
    "8px",
    "fullscreenEnabled",
    "message",
    "\x20!important;\x20font-weight:\x20bold\x20!important;",
    "Cari\x20soal...",
    "setAttribute",
    "cssText",
    "question",
    "20px",
    "auth",
    "14px",
    "questionMedia",
    "href",
    "div",
    "touches",
    "quizizz-content",
    "color:\x20#666\x20!important;\x20font-size:\x20",
    "appendChild",
    "✓\x20Aktif!",
    "offsetTop",
    "0px",
    "error",
    "dithack-license-modal",
    "innerHeight",
    "quizizz",
    "previousSibling",
    "\x20!important;",
    "defineProperty",
    "true_false",
    "\x20!important;\x20min-height:\x2020px\x20!important;",
    "block",
    "dataset",
    "offsetHeight",
    "body",
    "360px",
    "button",
    "color:\x20#d00\x20!important;\x20font-size:\x20",
    "mjx-container,\x20.MathJax",
    "Kode\x20Game\x20Wayground",
    "src",
    "mouseup",
    "Login",
    "setItem",
    "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20",
    "4px",
    "366rVpRKV",
    "target",
    "availWidth",
    "cursor:\x20pointer;\x20font-weight:\x20bold;\x20font-size:\x20",
    "10344UsXoYm",
    "Token\x20sudah\x20expired\x20pada\x20",
    "structure",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:8px;\x20overflow:hidden;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22math-answer\x20dithack-nomath\x22>",
    "cursor:\x20pointer;\x20padding:\x206px\x2010px;\x20background:\x20rgba(255,255,255,0.2);\x20border-radius:\x206px;\x20font-size:\x20",
    "<span\x20style=\x22background:#fef3c7;\x20color:#d97706;\x20font-size:10px;\x20padding:1px\x205px;\x20border-radius:4px;\x20margin-left:4px;\x20font-weight:bold;\x22>MULTI</span>",
    "Memvalidasi...",
    "[Bypass]\x20Detection\x20bypass\x20loaded\x20successfully!",
    "alt",
    "active",
    "TEXT_NODE",
    "filter",
    "find",
    "3740qoqJMl",
    "expired",
    "BLANK",
    "padding:20px;\x20text-align:center;\x20margin-top:10px;",
    "onresize",
    "</div>",
    "left",
    "length",
    "kahoot",
    "opacity",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2042px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x2042px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20object-fit:\x20contain\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20pointer-events:\x20none\x20!important;\x0a\x20\x20\x20\x20",
    "<div>",
    "flex",
    "forEach",
    ".hide-tail",
    "white",
    "sticky",
    "0.1",
    "offsetWidth",
    "image",
    "indexOf",
    "focusin",
    "#ccc",
    "clientX",
    "userSelect",
    "outerHeight",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20width:\x20100%\x20!important;\x20padding:\x20",
    "layout",
    "toLowerCase",
    "width",
    "center",
    "webkitRequestFullscreen",
    "log",
    "📝\x20Wayground",
    "https://dithack.vercel.app/frontend/src/ico/icodh.png",
    "Belum\x20punya\x20token?\x20<a\x20href=\x22https://dithack.vercel.app\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20#4b4bfF;\x20text-decoration:\x20none;\x22>Beli\x20di\x20sini</a>",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20flex:\x201\x20!important;\x20padding:\x208px\x2012px\x20!important;\x20border-radius:\x208px\x200\x200\x208px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#ccc\x20!important;\x20border-right:\x20none\x20!important;\x20font-size:\x2014px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20height:\x2040px\x20!important;\x20line-height:\x2024px\x20!important;\x20box-sizing:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20outline:\x20none\x20!important;\x20margin:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "includes",
    "[data-pin],\x20.game-pin,\x20[class*=\x22pin\x22]",
    "hidden",
    "exitFullscreen",
    "auto",
    "display:flex;\x20gap:8px;\x20margin-bottom:12px;\x20justify-content:center;",
    "disabled",
    "max",
    "get",
    "multiAnswer",
    "\x20!important;\x20font-weight:\x20bold\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20cursor:\x20pointer\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "addEventListener",
    "#00aa00",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22dithack-nomath\x22>",
    "5MZTAqw",
  ];
  a0_0x5dd3 = function () {
    return _0x3987d2;
  };
  return a0_0x5dd3();
}
