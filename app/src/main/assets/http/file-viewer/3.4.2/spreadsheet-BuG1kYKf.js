import { c as Dn, aa as ia, aN as aa, a as sa, a3 as la, B as da, ac as ca, a4 as ha, u as ua, aO as fa, b as pa, h as ga, d as ma, J as va, a5 as wa } from "./file-viewer-word-D95NKsky.js";
const en = /* @__PURE__ */ new WeakMap(), Gr = (e, t) => {
  let r = en.get(e);
  if (!r || r.revision !== e.autoHeightRevision) {
    const i = [...e.autoRowHeights].filter(([d]) => !e.rowHeightOverrides.has(d) && !e.fixedHeightRows.has(d)).map(([d, h]) => {
      var c;
      return [
        d,
        Math.max(0, h - ((c = e.sourceRowHeights.get(d)) !== null && c !== void 0 ? c : e.defaults.rowHeight))
      ];
    }).filter(([, d]) => d > 0).sort((d, h) => d[0] - h[0]);
    let l = 0;
    r = {
      revision: e.autoHeightRevision,
      rows: i.map(([d]) => d),
      sums: i.map(([, d]) => l += d)
    }, en.set(e, r);
  }
  let o = 0, n = r.rows.length;
  for (; o < n; ) {
    const i = o + n >>> 1;
    r.rows[i] < t ? o = i + 1 : n = i;
  }
  return o ? r.sums[o - 1] : 0;
}, ba = (e, t) => {
  const r = e.rowAnchor;
  if (!r || r.mode === "absolute")
    return e;
  const o = Gr(t, r.fromRow), n = r.mode === "cell" ? Gr(t, r.fromRow + 1) : r.mode === "twoCell" && r.toRow !== void 0 ? Gr(t, r.toRow) : o;
  return {
    ...e,
    top: e.top + o,
    height: Math.max(0.1, e.height + n - o)
  };
}, Jt = { rows: 1048576, cols: 16384 }, rr = { rows: 500, cols: 64 }, qe = (e, t, r = 0) => Number.isSafeInteger(e) && e >= r && e <= t, Qr = (e) => {
  if (!qe(e.row, Jt.rows - 1) || !qe(e.col, Jt.cols - 1))
    throw new RangeError("Invalid spreadsheet source address");
}, xa = (e) => {
  if (!e || !qe(e.id, Number.MAX_SAFE_INTEGER) || !qe(e.rowCount, rr.rows, 1) || !qe(e.colCount, rr.cols, 1))
    throw new RangeError("Invalid or oversized spreadsheet region");
  Qr({ row: e.startRow, col: e.startCol }), Qr({ row: e.startRow + e.rowCount - 1, col: e.startCol + e.colCount - 1 });
}, Rl = (e, t, r = Jt) => {
  if (Qr(e), !qe(r.rows, Jt.rows, 1) || !qe(r.cols, Jt.cols, 1) || e.row >= r.rows || e.col >= r.cols)
    throw new RangeError("Address outside source extent");
  const o = Math.min(r.rows, rr.rows), n = Math.min(r.cols, rr.cols), i = {
    id: t,
    startRow: Math.min(Math.max(0, e.row - Math.floor(o / 2)), r.rows - o),
    startCol: Math.min(Math.max(0, e.col - Math.floor(n / 2)), r.cols - n),
    rowCount: o,
    colCount: n
  };
  return xa(i), i;
}, Tl = (e, t) => {
  const r = t.row - e.startRow, o = t.col - e.startCol;
  return qe(r, e.rowCount - 1) && qe(o, e.colCount - 1) ? { row: r, col: o } : null;
}, Ll = (e, t) => t.row < e.startRow + e.rowCount && t.row + t.rowspan > e.startRow && t.col < e.startCol + e.colCount && t.col + t.colspan > e.startCol, Kt = { rows: 5e4, cols: 1024, windowCells: 128e3 }, Hl = (e) => {
  const t = Math.min(e.rows, rr.rows) * e.cols, r = [
    ...e.rows > Kt.rows ? ["row-count"] : [],
    ...e.cols > Kt.cols ? ["column-count"] : [],
    ...t > Kt.windowCells ? ["window-cells"] : []
  ];
  return { scope: "default-renderer", kind: r.length ? "region-required" : "ordinary", reasons: r, windowCells: t, limits: { ...Kt } };
}, Fl = { tiles: 4096, visitedCells: 2e6 }, gt = 500, tn = 3, rn = 1, so = "__index", lo = "__k", ir = "__s", ya = (e) => Math.min(gt, Math.max(1, Math.floor(Kt.windowCells / Math.max(1, e)))), Mr = {
  rowHeight: 20,
  colWidth: 64
}, Ke = {
  Placeholder: 0,
  Loading: 1,
  Loaded: 2
}, Yr = (e = gt) => ({
  active: !1,
  totalRows: 0,
  totalCols: 0,
  windowSize: e,
  indexOffset: 0,
  defaults: { ...Mr },
  dataKeys: [],
  rows: [],
  columns: [],
  cellCache: /* @__PURE__ */ new Map(),
  mergeStartMap: /* @__PURE__ */ new Map(),
  mergeCoveredMap: /* @__PURE__ */ new Map(),
  rowHeightCache: /* @__PURE__ */ new Map(),
  sourceRowHeights: /* @__PURE__ */ new Map(),
  fixedHeightRows: /* @__PURE__ */ new Set(),
  autoHeightDisabled: !1,
  autoHeightCells: /* @__PURE__ */ new Map(),
  autoRowHeights: /* @__PURE__ */ new Map(),
  autoHeightRevision: 0,
  rowHeightOverrides: /* @__PURE__ */ new Map(),
  windowRows: /* @__PURE__ */ new Map(),
  windowCells: /* @__PURE__ */ new Map(),
  loadedWindows: /* @__PURE__ */ new Set(),
  loadingWindows: /* @__PURE__ */ new Set()
}), Ie = (e, t) => `${e}-${t}`, Ze = (e) => `c${e}`, qr = (e) => {
  var t;
  return (t = e?.[ir]) !== null && t !== void 0 ? t : Ke.Placeholder;
}, _a = (e) => {
  const t = new Array(e);
  for (let r = 0; r < e; r += 1)
    t[r] = {
      [lo]: `${r}`,
      [ir]: Ke.Placeholder
    };
  return t;
}, Ea = (e, t = gt) => e ? Math.floor(Math.max(e - 1, 0) / t) * t : 0, kr = (e = 0, t = 0, r = gt) => Math.min(Math.max(e, 0), Ea(t, r)), Qt = (e = 0, t = 0, r = gt) => {
  const o = Math.floor(Math.max(e, 0) / r) * r;
  return kr(o, t, r);
}, Ca = ({ startRow: e, endRow: t, direction: r, totalRows: o, windowSize: n = gt, far: i = !1 }) => {
  const l = /* @__PURE__ */ new Set(), d = Qt(e, o, n), h = Qt(t, o, n);
  for (let g = d; g <= h; g += n)
    l.add(g);
  const c = i ? tn + 1 : tn, m = i ? rn + 1 : rn, p = r > 0 ? h : d;
  for (let g = 1; g <= c; g += 1)
    l.add(kr(p + r * g * n, o, n));
  for (let g = 1; g <= m; g += 1)
    l.add(kr(p - r * g * n, o, n));
  return Array.from(l);
}, on = (e, t, r, o, n = gt) => {
  const i = Math.min(r + n, t);
  for (let l = r; l < i; l += 1) {
    const d = e[l];
    d && (d[ir] = o);
  }
};
function Rr(e) {
  "@babel/helpers - typeof";
  return Rr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Rr(e);
}
var Sa = /^\s+/, Ma = /\s+$/;
function H(e, t) {
  if (e = e || "", t = t || {}, e instanceof H)
    return e;
  if (!(this instanceof H))
    return new H(e, t);
  var r = Aa(e);
  this._originalInput = e, this._r = r.r, this._g = r.g, this._b = r.b, this._a = r.a, this._roundA = Math.round(100 * this._a) / 100, this._format = t.format || r.format, this._gradientType = t.gradientType, this._r < 1 && (this._r = Math.round(this._r)), this._g < 1 && (this._g = Math.round(this._g)), this._b < 1 && (this._b = Math.round(this._b)), this._ok = r.ok;
}
H.prototype = {
  isDark: function() {
    return this.getBrightness() < 128;
  },
  isLight: function() {
    return !this.isDark();
  },
  isValid: function() {
    return this._ok;
  },
  getOriginalInput: function() {
    return this._originalInput;
  },
  getFormat: function() {
    return this._format;
  },
  getAlpha: function() {
    return this._a;
  },
  getBrightness: function() {
    var t = this.toRgb();
    return (t.r * 299 + t.g * 587 + t.b * 114) / 1e3;
  },
  getLuminance: function() {
    var t = this.toRgb(), r, o, n, i, l, d;
    return r = t.r / 255, o = t.g / 255, n = t.b / 255, r <= 0.03928 ? i = r / 12.92 : i = Math.pow((r + 0.055) / 1.055, 2.4), o <= 0.03928 ? l = o / 12.92 : l = Math.pow((o + 0.055) / 1.055, 2.4), n <= 0.03928 ? d = n / 12.92 : d = Math.pow((n + 0.055) / 1.055, 2.4), 0.2126 * i + 0.7152 * l + 0.0722 * d;
  },
  setAlpha: function(t) {
    return this._a = Wn(t), this._roundA = Math.round(100 * this._a) / 100, this;
  },
  toHsv: function() {
    var t = an(this._r, this._g, this._b);
    return {
      h: t.h * 360,
      s: t.s,
      v: t.v,
      a: this._a
    };
  },
  toHsvString: function() {
    var t = an(this._r, this._g, this._b), r = Math.round(t.h * 360), o = Math.round(t.s * 100), n = Math.round(t.v * 100);
    return this._a == 1 ? "hsv(" + r + ", " + o + "%, " + n + "%)" : "hsva(" + r + ", " + o + "%, " + n + "%, " + this._roundA + ")";
  },
  toHsl: function() {
    var t = nn(this._r, this._g, this._b);
    return {
      h: t.h * 360,
      s: t.s,
      l: t.l,
      a: this._a
    };
  },
  toHslString: function() {
    var t = nn(this._r, this._g, this._b), r = Math.round(t.h * 360), o = Math.round(t.s * 100), n = Math.round(t.l * 100);
    return this._a == 1 ? "hsl(" + r + ", " + o + "%, " + n + "%)" : "hsla(" + r + ", " + o + "%, " + n + "%, " + this._roundA + ")";
  },
  toHex: function(t) {
    return sn(this._r, this._g, this._b, t);
  },
  toHexString: function(t) {
    return "#" + this.toHex(t);
  },
  toHex8: function(t) {
    return La(this._r, this._g, this._b, this._a, t);
  },
  toHex8String: function(t) {
    return "#" + this.toHex8(t);
  },
  toRgb: function() {
    return {
      r: Math.round(this._r),
      g: Math.round(this._g),
      b: Math.round(this._b),
      a: this._a
    };
  },
  toRgbString: function() {
    return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
  },
  toPercentageRgb: function() {
    return {
      r: Math.round(le(this._r, 255) * 100) + "%",
      g: Math.round(le(this._g, 255) * 100) + "%",
      b: Math.round(le(this._b, 255) * 100) + "%",
      a: this._a
    };
  },
  toPercentageRgbString: function() {
    return this._a == 1 ? "rgb(" + Math.round(le(this._r, 255) * 100) + "%, " + Math.round(le(this._g, 255) * 100) + "%, " + Math.round(le(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(le(this._r, 255) * 100) + "%, " + Math.round(le(this._g, 255) * 100) + "%, " + Math.round(le(this._b, 255) * 100) + "%, " + this._roundA + ")";
  },
  toName: function() {
    return this._a === 0 ? "transparent" : this._a < 1 ? !1 : Va[sn(this._r, this._g, this._b, !0)] || !1;
  },
  toFilter: function(t) {
    var r = "#" + ln(this._r, this._g, this._b, this._a), o = r, n = this._gradientType ? "GradientType = 1, " : "";
    if (t) {
      var i = H(t);
      o = "#" + ln(i._r, i._g, i._b, i._a);
    }
    return "progid:DXImageTransform.Microsoft.gradient(" + n + "startColorstr=" + r + ",endColorstr=" + o + ")";
  },
  toString: function(t) {
    var r = !!t;
    t = t || this._format;
    var o = !1, n = this._a < 1 && this._a >= 0, i = !r && n && (t === "hex" || t === "hex6" || t === "hex3" || t === "hex4" || t === "hex8" || t === "name");
    return i ? t === "name" && this._a === 0 ? this.toName() : this.toRgbString() : (t === "rgb" && (o = this.toRgbString()), t === "prgb" && (o = this.toPercentageRgbString()), (t === "hex" || t === "hex6") && (o = this.toHexString()), t === "hex3" && (o = this.toHexString(!0)), t === "hex4" && (o = this.toHex8String(!0)), t === "hex8" && (o = this.toHex8String()), t === "name" && (o = this.toName()), t === "hsl" && (o = this.toHslString()), t === "hsv" && (o = this.toHsvString()), o || this.toHexString());
  },
  clone: function() {
    return H(this.toString());
  },
  _applyModification: function(t, r) {
    var o = t.apply(null, [this].concat([].slice.call(r)));
    return this._r = o._r, this._g = o._g, this._b = o._b, this.setAlpha(o._a), this;
  },
  lighten: function() {
    return this._applyModification(Oa, arguments);
  },
  brighten: function() {
    return this._applyModification($a, arguments);
  },
  darken: function() {
    return this._applyModification(Ia, arguments);
  },
  desaturate: function() {
    return this._applyModification(Ha, arguments);
  },
  saturate: function() {
    return this._applyModification(Fa, arguments);
  },
  greyscale: function() {
    return this._applyModification(Na, arguments);
  },
  spin: function() {
    return this._applyModification(Da, arguments);
  },
  _applyCombination: function(t, r) {
    return t.apply(null, [this].concat([].slice.call(r)));
  },
  analogous: function() {
    return this._applyCombination(Pa, arguments);
  },
  complement: function() {
    return this._applyCombination(Wa, arguments);
  },
  monochromatic: function() {
    return this._applyCombination(Ba, arguments);
  },
  splitcomplement: function() {
    return this._applyCombination(za, arguments);
  },
  // Disabled until https://github.com/bgrins/TinyColor/issues/254
  // polyad: function (number) {
  //   return this._applyCombination(polyad, [number]);
  // },
  triad: function() {
    return this._applyCombination(dn, [3]);
  },
  tetrad: function() {
    return this._applyCombination(dn, [4]);
  }
};
H.fromRatio = function(e, t) {
  if (Rr(e) == "object") {
    var r = {};
    for (var o in e)
      e.hasOwnProperty(o) && (o === "a" ? r[o] = e[o] : r[o] = Zt(e[o]));
    e = r;
  }
  return H(e, t);
};
function Aa(e) {
  var t = {
    r: 0,
    g: 0,
    b: 0
  }, r = 1, o = null, n = null, i = null, l = !1, d = !1;
  return typeof e == "string" && (e = Ga(e)), Rr(e) == "object" && (Ge(e.r) && Ge(e.g) && Ge(e.b) ? (t = ka(e.r, e.g, e.b), l = !0, d = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : Ge(e.h) && Ge(e.s) && Ge(e.v) ? (o = Zt(e.s), n = Zt(e.v), t = Ta(e.h, o, n), l = !0, d = "hsv") : Ge(e.h) && Ge(e.s) && Ge(e.l) && (o = Zt(e.s), i = Zt(e.l), t = Ra(e.h, o, i), l = !0, d = "hsl"), e.hasOwnProperty("a") && (r = e.a)), r = Wn(r), {
    ok: l,
    format: e.format || d,
    r: Math.min(255, Math.max(t.r, 0)),
    g: Math.min(255, Math.max(t.g, 0)),
    b: Math.min(255, Math.max(t.b, 0)),
    a: r
  };
}
function ka(e, t, r) {
  return {
    r: le(e, 255) * 255,
    g: le(t, 255) * 255,
    b: le(r, 255) * 255
  };
}
function nn(e, t, r) {
  e = le(e, 255), t = le(t, 255), r = le(r, 255);
  var o = Math.max(e, t, r), n = Math.min(e, t, r), i, l, d = (o + n) / 2;
  if (o == n)
    i = l = 0;
  else {
    var h = o - n;
    switch (l = d > 0.5 ? h / (2 - o - n) : h / (o + n), o) {
      case e:
        i = (t - r) / h + (t < r ? 6 : 0);
        break;
      case t:
        i = (r - e) / h + 2;
        break;
      case r:
        i = (e - t) / h + 4;
        break;
    }
    i /= 6;
  }
  return {
    h: i,
    s: l,
    l: d
  };
}
function Ra(e, t, r) {
  var o, n, i;
  e = le(e, 360), t = le(t, 100), r = le(r, 100);
  function l(c, m, p) {
    return p < 0 && (p += 1), p > 1 && (p -= 1), p < 1 / 6 ? c + (m - c) * 6 * p : p < 1 / 2 ? m : p < 2 / 3 ? c + (m - c) * (2 / 3 - p) * 6 : c;
  }
  if (t === 0)
    o = n = i = r;
  else {
    var d = r < 0.5 ? r * (1 + t) : r + t - r * t, h = 2 * r - d;
    o = l(h, d, e + 1 / 3), n = l(h, d, e), i = l(h, d, e - 1 / 3);
  }
  return {
    r: o * 255,
    g: n * 255,
    b: i * 255
  };
}
function an(e, t, r) {
  e = le(e, 255), t = le(t, 255), r = le(r, 255);
  var o = Math.max(e, t, r), n = Math.min(e, t, r), i, l, d = o, h = o - n;
  if (l = o === 0 ? 0 : h / o, o == n)
    i = 0;
  else {
    switch (o) {
      case e:
        i = (t - r) / h + (t < r ? 6 : 0);
        break;
      case t:
        i = (r - e) / h + 2;
        break;
      case r:
        i = (e - t) / h + 4;
        break;
    }
    i /= 6;
  }
  return {
    h: i,
    s: l,
    v: d
  };
}
function Ta(e, t, r) {
  e = le(e, 360) * 6, t = le(t, 100), r = le(r, 100);
  var o = Math.floor(e), n = e - o, i = r * (1 - t), l = r * (1 - n * t), d = r * (1 - (1 - n) * t), h = o % 6, c = [r, l, i, i, d, r][h], m = [d, r, r, l, i, i][h], p = [i, i, d, r, r, l][h];
  return {
    r: c * 255,
    g: m * 255,
    b: p * 255
  };
}
function sn(e, t, r, o) {
  var n = [De(Math.round(e).toString(16)), De(Math.round(t).toString(16)), De(Math.round(r).toString(16))];
  return o && n[0].charAt(0) == n[0].charAt(1) && n[1].charAt(0) == n[1].charAt(1) && n[2].charAt(0) == n[2].charAt(1) ? n[0].charAt(0) + n[1].charAt(0) + n[2].charAt(0) : n.join("");
}
function La(e, t, r, o, n) {
  var i = [De(Math.round(e).toString(16)), De(Math.round(t).toString(16)), De(Math.round(r).toString(16)), De(zn(o))];
  return n && i[0].charAt(0) == i[0].charAt(1) && i[1].charAt(0) == i[1].charAt(1) && i[2].charAt(0) == i[2].charAt(1) && i[3].charAt(0) == i[3].charAt(1) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) + i[3].charAt(0) : i.join("");
}
function ln(e, t, r, o) {
  var n = [De(zn(o)), De(Math.round(e).toString(16)), De(Math.round(t).toString(16)), De(Math.round(r).toString(16))];
  return n.join("");
}
H.equals = function(e, t) {
  return !e || !t ? !1 : H(e).toRgbString() == H(t).toRgbString();
};
H.random = function() {
  return H.fromRatio({
    r: Math.random(),
    g: Math.random(),
    b: Math.random()
  });
};
function Ha(e, t) {
  t = t === 0 ? 0 : t || 10;
  var r = H(e).toHsl();
  return r.s -= t / 100, r.s = Fr(r.s), H(r);
}
function Fa(e, t) {
  t = t === 0 ? 0 : t || 10;
  var r = H(e).toHsl();
  return r.s += t / 100, r.s = Fr(r.s), H(r);
}
function Na(e) {
  return H(e).desaturate(100);
}
function Oa(e, t) {
  t = t === 0 ? 0 : t || 10;
  var r = H(e).toHsl();
  return r.l += t / 100, r.l = Fr(r.l), H(r);
}
function $a(e, t) {
  t = t === 0 ? 0 : t || 10;
  var r = H(e).toRgb();
  return r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(t / 100)))), r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(t / 100)))), r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(t / 100)))), H(r);
}
function Ia(e, t) {
  t = t === 0 ? 0 : t || 10;
  var r = H(e).toHsl();
  return r.l -= t / 100, r.l = Fr(r.l), H(r);
}
function Da(e, t) {
  var r = H(e).toHsl(), o = (r.h + t) % 360;
  return r.h = o < 0 ? 360 + o : o, H(r);
}
function Wa(e) {
  var t = H(e).toHsl();
  return t.h = (t.h + 180) % 360, H(t);
}
function dn(e, t) {
  if (isNaN(t) || t <= 0)
    throw new Error("Argument to polyad must be a positive number");
  for (var r = H(e).toHsl(), o = [H(e)], n = 360 / t, i = 1; i < t; i++)
    o.push(H({
      h: (r.h + i * n) % 360,
      s: r.s,
      l: r.l
    }));
  return o;
}
function za(e) {
  var t = H(e).toHsl(), r = t.h;
  return [H(e), H({
    h: (r + 72) % 360,
    s: t.s,
    l: t.l
  }), H({
    h: (r + 216) % 360,
    s: t.s,
    l: t.l
  })];
}
function Pa(e, t, r) {
  t = t || 6, r = r || 30;
  var o = H(e).toHsl(), n = 360 / r, i = [H(e)];
  for (o.h = (o.h - (n * t >> 1) + 720) % 360; --t; )
    o.h = (o.h + n) % 360, i.push(H(o));
  return i;
}
function Ba(e, t) {
  t = t || 6;
  for (var r = H(e).toHsv(), o = r.h, n = r.s, i = r.v, l = [], d = 1 / t; t--; )
    l.push(H({
      h: o,
      s: n,
      v: i
    })), i = (i + d) % 1;
  return l;
}
H.mix = function(e, t, r) {
  r = r === 0 ? 0 : r || 50;
  var o = H(e).toRgb(), n = H(t).toRgb(), i = r / 100, l = {
    r: (n.r - o.r) * i + o.r,
    g: (n.g - o.g) * i + o.g,
    b: (n.b - o.b) * i + o.b,
    a: (n.a - o.a) * i + o.a
  };
  return H(l);
};
H.readability = function(e, t) {
  var r = H(e), o = H(t);
  return (Math.max(r.getLuminance(), o.getLuminance()) + 0.05) / (Math.min(r.getLuminance(), o.getLuminance()) + 0.05);
};
H.isReadable = function(e, t, r) {
  var o = H.readability(e, t), n, i;
  switch (i = !1, n = Ya(r), n.level + n.size) {
    case "AAsmall":
    case "AAAlarge":
      i = o >= 4.5;
      break;
    case "AAlarge":
      i = o >= 3;
      break;
    case "AAAsmall":
      i = o >= 7;
      break;
  }
  return i;
};
H.mostReadable = function(e, t, r) {
  var o = null, n = 0, i, l, d, h;
  r = r || {}, l = r.includeFallbackColors, d = r.level, h = r.size;
  for (var c = 0; c < t.length; c++)
    i = H.readability(e, t[c]), i > n && (n = i, o = H(t[c]));
  return H.isReadable(e, o, {
    level: d,
    size: h
  }) || !l ? o : (r.includeFallbackColors = !1, H.mostReadable(e, ["#fff", "#000"], r));
};
var eo = H.names = {
  aliceblue: "f0f8ff",
  antiquewhite: "faebd7",
  aqua: "0ff",
  aquamarine: "7fffd4",
  azure: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "000",
  blanchedalmond: "ffebcd",
  blue: "00f",
  blueviolet: "8a2be2",
  brown: "a52a2a",
  burlywood: "deb887",
  burntsienna: "ea7e5d",
  cadetblue: "5f9ea0",
  chartreuse: "7fff00",
  chocolate: "d2691e",
  coral: "ff7f50",
  cornflowerblue: "6495ed",
  cornsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "0ff",
  darkblue: "00008b",
  darkcyan: "008b8b",
  darkgoldenrod: "b8860b",
  darkgray: "a9a9a9",
  darkgreen: "006400",
  darkgrey: "a9a9a9",
  darkkhaki: "bdb76b",
  darkmagenta: "8b008b",
  darkolivegreen: "556b2f",
  darkorange: "ff8c00",
  darkorchid: "9932cc",
  darkred: "8b0000",
  darksalmon: "e9967a",
  darkseagreen: "8fbc8f",
  darkslateblue: "483d8b",
  darkslategray: "2f4f4f",
  darkslategrey: "2f4f4f",
  darkturquoise: "00ced1",
  darkviolet: "9400d3",
  deeppink: "ff1493",
  deepskyblue: "00bfff",
  dimgray: "696969",
  dimgrey: "696969",
  dodgerblue: "1e90ff",
  firebrick: "b22222",
  floralwhite: "fffaf0",
  forestgreen: "228b22",
  fuchsia: "f0f",
  gainsboro: "dcdcdc",
  ghostwhite: "f8f8ff",
  gold: "ffd700",
  goldenrod: "daa520",
  gray: "808080",
  green: "008000",
  greenyellow: "adff2f",
  grey: "808080",
  honeydew: "f0fff0",
  hotpink: "ff69b4",
  indianred: "cd5c5c",
  indigo: "4b0082",
  ivory: "fffff0",
  khaki: "f0e68c",
  lavender: "e6e6fa",
  lavenderblush: "fff0f5",
  lawngreen: "7cfc00",
  lemonchiffon: "fffacd",
  lightblue: "add8e6",
  lightcoral: "f08080",
  lightcyan: "e0ffff",
  lightgoldenrodyellow: "fafad2",
  lightgray: "d3d3d3",
  lightgreen: "90ee90",
  lightgrey: "d3d3d3",
  lightpink: "ffb6c1",
  lightsalmon: "ffa07a",
  lightseagreen: "20b2aa",
  lightskyblue: "87cefa",
  lightslategray: "789",
  lightslategrey: "789",
  lightsteelblue: "b0c4de",
  lightyellow: "ffffe0",
  lime: "0f0",
  limegreen: "32cd32",
  linen: "faf0e6",
  magenta: "f0f",
  maroon: "800000",
  mediumaquamarine: "66cdaa",
  mediumblue: "0000cd",
  mediumorchid: "ba55d3",
  mediumpurple: "9370db",
  mediumseagreen: "3cb371",
  mediumslateblue: "7b68ee",
  mediumspringgreen: "00fa9a",
  mediumturquoise: "48d1cc",
  mediumvioletred: "c71585",
  midnightblue: "191970",
  mintcream: "f5fffa",
  mistyrose: "ffe4e1",
  moccasin: "ffe4b5",
  navajowhite: "ffdead",
  navy: "000080",
  oldlace: "fdf5e6",
  olive: "808000",
  olivedrab: "6b8e23",
  orange: "ffa500",
  orangered: "ff4500",
  orchid: "da70d6",
  palegoldenrod: "eee8aa",
  palegreen: "98fb98",
  paleturquoise: "afeeee",
  palevioletred: "db7093",
  papayawhip: "ffefd5",
  peachpuff: "ffdab9",
  peru: "cd853f",
  pink: "ffc0cb",
  plum: "dda0dd",
  powderblue: "b0e0e6",
  purple: "800080",
  rebeccapurple: "663399",
  red: "f00",
  rosybrown: "bc8f8f",
  royalblue: "4169e1",
  saddlebrown: "8b4513",
  salmon: "fa8072",
  sandybrown: "f4a460",
  seagreen: "2e8b57",
  seashell: "fff5ee",
  sienna: "a0522d",
  silver: "c0c0c0",
  skyblue: "87ceeb",
  slateblue: "6a5acd",
  slategray: "708090",
  slategrey: "708090",
  snow: "fffafa",
  springgreen: "00ff7f",
  steelblue: "4682b4",
  tan: "d2b48c",
  teal: "008080",
  thistle: "d8bfd8",
  tomato: "ff6347",
  turquoise: "40e0d0",
  violet: "ee82ee",
  wheat: "f5deb3",
  white: "fff",
  whitesmoke: "f5f5f5",
  yellow: "ff0",
  yellowgreen: "9acd32"
}, Va = H.hexNames = ja(eo);
function ja(e) {
  var t = {};
  for (var r in e)
    e.hasOwnProperty(r) && (t[e[r]] = r);
  return t;
}
function Wn(e) {
  return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function le(e, t) {
  Xa(e) && (e = "100%");
  var r = Ua(e);
  return e = Math.min(t, Math.max(0, parseFloat(e))), r && (e = parseInt(e * t, 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e % t / parseFloat(t);
}
function Fr(e) {
  return Math.min(1, Math.max(0, e));
}
function ke(e) {
  return parseInt(e, 16);
}
function Xa(e) {
  return typeof e == "string" && e.indexOf(".") != -1 && parseFloat(e) === 1;
}
function Ua(e) {
  return typeof e == "string" && e.indexOf("%") != -1;
}
function De(e) {
  return e.length == 1 ? "0" + e : "" + e;
}
function Zt(e) {
  return e <= 1 && (e = e * 100 + "%"), e;
}
function zn(e) {
  return Math.round(parseFloat(e) * 255).toString(16);
}
function cn(e) {
  return ke(e) / 255;
}
var $e = (function() {
  var e = "[-\\+]?\\d+%?", t = "[-\\+]?\\d*\\.\\d+%?", r = "(?:" + t + ")|(?:" + e + ")", o = "[\\s|\\(]+(" + r + ")[,|\\s]+(" + r + ")[,|\\s]+(" + r + ")\\s*\\)?", n = "[\\s|\\(]+(" + r + ")[,|\\s]+(" + r + ")[,|\\s]+(" + r + ")[,|\\s]+(" + r + ")\\s*\\)?";
  return {
    CSS_UNIT: new RegExp(r),
    rgb: new RegExp("rgb" + o),
    rgba: new RegExp("rgba" + n),
    hsl: new RegExp("hsl" + o),
    hsla: new RegExp("hsla" + n),
    hsv: new RegExp("hsv" + o),
    hsva: new RegExp("hsva" + n),
    hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
    hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
  };
})();
function Ge(e) {
  return !!$e.CSS_UNIT.exec(e);
}
function Ga(e) {
  e = e.replace(Sa, "").replace(Ma, "").toLowerCase();
  var t = !1;
  if (eo[e])
    e = eo[e], t = !0;
  else if (e == "transparent")
    return {
      r: 0,
      g: 0,
      b: 0,
      a: 0,
      format: "name"
    };
  var r;
  return (r = $e.rgb.exec(e)) ? {
    r: r[1],
    g: r[2],
    b: r[3]
  } : (r = $e.rgba.exec(e)) ? {
    r: r[1],
    g: r[2],
    b: r[3],
    a: r[4]
  } : (r = $e.hsl.exec(e)) ? {
    h: r[1],
    s: r[2],
    l: r[3]
  } : (r = $e.hsla.exec(e)) ? {
    h: r[1],
    s: r[2],
    l: r[3],
    a: r[4]
  } : (r = $e.hsv.exec(e)) ? {
    h: r[1],
    s: r[2],
    v: r[3]
  } : (r = $e.hsva.exec(e)) ? {
    h: r[1],
    s: r[2],
    v: r[3],
    a: r[4]
  } : (r = $e.hex8.exec(e)) ? {
    r: ke(r[1]),
    g: ke(r[2]),
    b: ke(r[3]),
    a: cn(r[4]),
    format: t ? "name" : "hex8"
  } : (r = $e.hex6.exec(e)) ? {
    r: ke(r[1]),
    g: ke(r[2]),
    b: ke(r[3]),
    format: t ? "name" : "hex"
  } : (r = $e.hex4.exec(e)) ? {
    r: ke(r[1] + "" + r[1]),
    g: ke(r[2] + "" + r[2]),
    b: ke(r[3] + "" + r[3]),
    a: cn(r[4] + "" + r[4]),
    format: t ? "name" : "hex8"
  } : (r = $e.hex3.exec(e)) ? {
    r: ke(r[1] + "" + r[1]),
    g: ke(r[2] + "" + r[2]),
    b: ke(r[3] + "" + r[3]),
    format: t ? "name" : "hex"
  } : !1;
}
function Ya(e) {
  var t, r;
  return e = e || {
    level: "AA",
    size: "small"
  }, t = (e.level || "AA").toUpperCase(), r = (e.size || "small").toLowerCase(), t !== "AA" && t !== "AAA" && (t = "AA"), r !== "small" && r !== "large" && (r = "small"), {
    level: t,
    size: r
  };
}
const Rt = 68, er = 0.25, tr = 2.5, ar = 'Aptos, Calibri, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif', sr = 1056 / 72, hn = 8, Pn = 0.1, Nr = 2, Bn = 1.2, At = 34, Vn = 40, jn = 18, Xn = "#f3f3f3", Un = "#5f6368", qa = "#d7dbe0", Gn = "#1f2937", Yn = "#cbd5e1", Ka = "#374151", un = "#111827", fn = "#e5e7eb", Ut = "#21a366", Za = "rgba(33, 163, 102, 0.1)", Ja = 1, Qa = "#000000", es = {
  double: 8,
  solid: 7,
  dashed: 5,
  dotted: 4
}, pn = `bold 12px ${ar}`, to = `${sr}px ${ar}`, qn = 32, ts = 24, Kn = 14;
let Gt;
const gn = /* @__PURE__ */ new Map(), Ht = (e = 1) => Number.isFinite(e) ? Math.min(tr, Math.max(er, e)) : 1, Fe = (e, t) => Math.max(1, Math.round(e * Ht(t))), Or = (e, t) => {
  if (!e)
    return e;
  const r = Ht(t);
  return e.replace(/(\d+(?:\.\d+)?)px/g, (o, n) => `${Number(n) * r}px`);
}, _r = (e, t) => {
  if (e)
    return {
      ...e,
      width: Math.max(0.5, e.width * Ht(t))
    };
}, rs = (e, t) => {
  if (!e?.length)
    return;
  const r = Ht(t);
  return e.map((o) => ({
    ...o,
    ...o.fontSize ? { fontSize: o.fontSize * r } : {}
  }));
}, Ye = (e, t) => {
  if (e)
    return {
      ...e,
      font: Or(e.font, t),
      richText: rs(e.richText, t),
      borderTop: _r(e.borderTop, t),
      borderRight: _r(e.borderRight, t),
      borderBottom: _r(e.borderBottom, t),
      borderLeft: _r(e.borderLeft, t)
    };
}, Zn = (e) => Or(pn, e) || pn, Tr = (e) => Or(to, e) || to, os = (e, t = !1) => ({
  backgroundColor: t ? Gn : Xn,
  color: t ? Yn : Un,
  font: Zn(e)
}), ns = (e, t = !1) => ({
  backgroundColor: t ? "#18212f" : "#f4f7f9",
  color: t ? "#94a3b8" : "#73808d",
  font: Or(`italic ${sr}px ${ar}`, e)
}), Jn = (e) => e.map((t) => {
  var r;
  return {
    ...t,
    ...!((r = t.children) === null || r === void 0) && r.length ? { children: Jn(t.children) } : {}
  };
}), is = /* @__PURE__ */ new Set([
  "caption",
  "cursive",
  "emoji",
  "fangsong",
  "fantasy",
  "icon",
  "math",
  "menu",
  "message-box",
  "monospace",
  "sans-serif",
  "serif",
  "small-caption",
  "status-bar",
  "system-ui",
  "ui-monospace",
  "ui-rounded",
  "ui-sans-serif",
  "ui-serif"
]), as = (e) => {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? t.includes(",") || is.has(t.toLowerCase()) || t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? t : `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"` : ar;
}, ss = (e) => {
  if (typeof e.font == "string" && e.font.trim())
    return e.font;
  if (!(e.fontFamily !== void 0 || e.fontSize !== void 0 || e.fontWeight !== void 0 || e.fontStyle !== void 0))
    return;
  const r = (() => {
    const { fontWeight: o } = e;
    if (typeof o == "number")
      return o >= 600 ? "bold" : "normal";
    if (typeof o == "string") {
      const n = o.trim();
      return /^\d+$/.test(n) ? Number(n) >= 600 ? "bold" : "normal" : n;
    }
    return "normal";
  })();
  return [
    e.fontStyle || "normal",
    r,
    `${Number.parseFloat(e.fontSize) || sr}px`,
    as(e.fontFamily)
  ].join(" ");
}, Qn = (e) => {
  if (e) {
    if (e.includes("htLeft"))
      return "left";
    if (e.includes("htRight"))
      return "right";
    if (e.includes("htCenter"))
      return "center";
  }
}, ei = (e) => {
  if (e) {
    if (e.includes("htTop"))
      return "top";
    if (e.includes("htBottom"))
      return "bottom";
    if (e.includes("htMiddle"))
      return "middle";
  }
}, mn = (e, t) => !!e?.split(/\s+/).includes(t), ls = (e, t, r) => {
  var o;
  return typeof e == "number" ? e : (o = e?.[t]) !== null && o !== void 0 ? o : r;
}, it = (e) => {
  const t = Number(e?.width);
  return Number.isFinite(t) && t > 0 ? t : 0;
}, kt = (e) => !!e && !e.hide && it(e) > 0, ds = (e) => {
  var t, r;
  return !((r = (t = e.structure) === null || t === void 0 ? void 0 : t.columns) === null || r === void 0) && r.length ? e.structure.columns : e.columns;
}, cs = (e) => {
  var t, r;
  return (r = (t = e.structure) === null || t === void 0 ? void 0 : t.colWidths) !== null && r !== void 0 ? r : e.colWidths;
}, vn = (e, t, r) => {
  var o;
  return typeof e == "number" ? e : (o = e?.[t]) !== null && o !== void 0 ? o : r;
}, ft = (e, t) => typeof e == "number" && Number.isFinite(e) ? e <= 0 ? Pn : Math.max(Math.ceil(e), hn) : Math.max(Math.ceil(t), hn), hs = (e) => {
  if (e == null)
    return !1;
  const t = `${e}`.trim();
  return t ? !/^\d+([./:-]\d+)*$/.test(t) : !1;
}, us = (e, t = "source") => {
  if (t !== "legacy-records")
    return 0;
  const r = e.meta, o = e.data || [];
  if (!r || o.length < 2 || (e.merge || []).length)
    return 0;
  const n = (o[0] || []).filter((l) => `${l ?? ""}`.trim() !== ""), i = (o[1] || []).filter((l) => `${l ?? ""}`.trim() !== "");
  return n.length < Math.min(Math.max(Math.floor(r.totalCols / 2), 3), 6) || !n.every(hs) || i.length < 2 ? 0 : 1;
}, fs = (e, t = "source") => {
  var r, o, n;
  const i = ds(e), l = cs(e), d = ((o = (r = e.structure) === null || r === void 0 ? void 0 : r.freeze) === null || o === void 0 ? void 0 : o.columns) || 0, h = [{
    key: so,
    title: t === "legacy-records" ? "#" : "",
    type: "index",
    fixed: "left",
    width: Rt,
    minWidth: Rt,
    maxWidth: Rt,
    widthFillDisable: !0,
    headerAlign: "center",
    align: "center",
    headerVerticalAlign: "middle",
    verticalAlign: "middle",
    overflowTooltipShow: !1,
    overflowTooltipHeaderShow: !1
  }], c = [];
  for (let m = 0; m < (((n = e.meta) === null || n === void 0 ? void 0 : n.totalCols) || 0); m += 1) {
    const p = Ze(m), g = i?.[m], f = ls(l, m, e.defaults.colWidth), v = !!g?.hidden || f <= 0, y = ei(g?.className) || "middle";
    c.push(p), h.push({
      key: p,
      title: g?.title || `${m + 1}`,
      width: v ? 0 : Math.max(Math.ceil(f), 1),
      hide: v,
      ...m < d ? { fixed: "left" } : {},
      widthFillDisable: !0,
      renderType: "both",
      headerAlign: "center",
      headerVerticalAlign: "middle",
      align: Qn(g?.className) || "left",
      verticalAlign: y,
      overflowTooltipShow: !0,
      overflowTooltipHeaderShow: !0
    });
  }
  return { columns: h, dataKeys: c };
}, ti = (e, t) => {
  var r;
  const o = {
    ...e,
    ...!((r = e.children) === null || r === void 0) && r.length ? { children: e.children.map((d) => ti(d, t)) } : {}
  }, n = Number(e.width);
  Number.isFinite(n) && n > 0 && (o.width = Fe(n, t));
  const i = Number(e.minWidth);
  Number.isFinite(i) && i > 0 && (o.minWidth = Fe(i, t));
  const l = Number(e.maxWidth);
  return Number.isFinite(l) && l > 0 && (o.maxWidth = Fe(l, t)), o;
}, $r = (e, t = 1) => {
  const r = Ht(t);
  return r === 1 ? Jn(e) : e.map((o) => ti(o, r));
}, ps = (e, t, r) => {
  const o = $r(e, t), n = r > 0 ? Math.max(0, r - Kn - ts) : 1 / 0;
  let i = it(o[0]), l = 0;
  for (let d = 1; d < o.length; d += 1) {
    const h = o[d];
    if (h.fixed !== "left")
      break;
    const c = i + (h.hide ? 0 : it(h));
    l === d - 1 && c <= n ? (i = c, l = d) : delete h.fixed;
  }
  return { columns: o, frozenColumns: l };
}, gs = (e, t) => {
  let r = 0;
  const o = (n) => {
    var i;
    for (const l of n)
      if (!l.hide)
        if (!((i = l.children) === null || i === void 0) && i.length) {
          const d = o(l.children);
          if (d !== void 0)
            return d;
        } else {
          if (`${l.key}` === t)
            return r;
          r += Number(l.width) || 0;
        }
  };
  return o(e);
}, ms = (e) => {
  if (typeof e == "number" && Number.isFinite(e))
    return Math.max(e, 0);
  if (typeof e == "string") {
    const t = Number.parseFloat(e);
    return Number.isFinite(t) ? Math.max(t, 0) : 0;
  }
  return 0;
}, vs = (e) => {
  if (typeof e != "string")
    return "solid";
  const t = e.trim();
  switch (t) {
    case "double":
    case "dashed":
    case "dotted":
    case "solid":
      return t;
    default:
      return "solid";
  }
}, Er = (e, t) => {
  const r = ms(e[`border${t}Width`]);
  if (r)
    return {
      width: r,
      style: vs(e[`border${t}Style`]),
      color: e[`border${t}Color`] || Qa
    };
}, ro = (e) => e ? !!(e.borderTop || e.borderRight || e.borderBottom || e.borderLeft) : !1, ri = (e) => e ? !!(e.horizontalAlign || e.verticalAlign || e.wrapText || e.shrinkToFit) : !1, wn = (e, t) => {
  var r;
  return !((r = e?.richText) === null || r === void 0) && r.length ? !0 : ri(e) ? !!(e?.wrapText || e?.shrinkToFit || e?.horizontalAlign && e.horizontalAlign !== (t?.align || "left") || e?.verticalAlign && e.verticalAlign !== (t?.verticalAlign || "middle")) : !1;
}, ws = (e) => {
  switch (e) {
    case "center":
      return "center";
    case "right":
      return "flex-end";
    default:
      return "flex-start";
  }
}, bs = (e) => {
  switch (e) {
    case "top":
      return "flex-start";
    case "bottom":
      return "flex-end";
    default:
      return "center";
  }
}, xs = (e, t, r, o) => {
  switch (e) {
    case "right":
      return t - r;
    case "center":
      return -Math.min(o, Math.max((r - t) / 2, 0));
    default:
      return 0;
  }
}, ut = (e) => typeof e._height == "number" && e._height <= Pn, St = (e, t) => {
  const r = e?.key;
  if (typeof r == "string" && r.startsWith("c")) {
    const o = Number(r.slice(1));
    if (Number.isInteger(o) && o >= 0)
      return o;
  }
  return Math.max(t - 1, 0);
}, Yt = (e, t, r) => Ie(e, St(r, t) + 1), co = (e, t) => Ie(e, t + 1), ho = (e) => e == null ? "" : `${e}`, Lr = (e) => ho(e).trim() !== "", ys = (e) => /^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?%?$/.test(e.trim()), _s = (e, t, r, o) => {
  const n = `${t}
${r}
${e}`, i = gn.get(n);
  if (i !== void 0)
    return i;
  !Gt && o && (Gt = o.createElement("canvas"));
  const l = Gt?.getContext("2d");
  if (!l)
    return e.length * sr;
  l.font = t;
  const d = l.measureText(e).width + r * 2;
  return gn.set(n, d), d;
}, oo = (e, t, r, o) => {
  const n = e.columns[o + 1];
  if (!kt(n))
    return !1;
  const i = co(r, o);
  return e.mergeStartMap.has(i) || e.mergeCoveredMap.has(i) ? !1 : !Lr(t[Ze(o)]);
}, uo = (e) => {
  var t, r, o;
  return (o = (t = e.visibleFrozenColumns) !== null && t !== void 0 ? t : (r = e.freeze) === null || r === void 0 ? void 0 : r.columns) !== null && o !== void 0 ? o : 0;
}, bn = (e, t, r, o, n) => {
  let i = 0;
  const l = uo(e), d = o < l;
  for (let h = 1; h <= qn; h += 1) {
    const c = o + h * n;
    if (c < 0 || c >= e.totalCols || c < l !== d || !oo(e, t, r, c))
      break;
    i += it(e.columns[c + 1]);
  }
  return i;
}, no = (e, t, r, o, n, i, l, d, h) => {
  const c = ho(l);
  if (!c || i?.wrapText || i?.shrinkToFit || ys(c))
    return;
  const m = co(r, o);
  if (e.mergeStartMap.has(m) || e.mergeCoveredMap.has(m))
    return;
  const p = it(n);
  if (!p)
    return;
  const g = i?.font || Tr(d), f = Math.ceil(_s(c, g, Fe(Nr, d), h));
  if (f <= p)
    return;
  const v = i?.horizontalAlign || n?.align || "left", y = v === "right" || v === "center" ? bn(e, t, r, o, -1) : 0, C = v !== "right" ? bn(e, t, r, o, 1) : 0, $ = p + y + C;
  if ($ <= p)
    return;
  const V = Math.min(f, $);
  return {
    left: xs(v, p, V, y),
    width: V
  };
}, Es = (e, t, r) => {
  let o = 0;
  for (let n = t; n < r; n += 1)
    o += it(e.columns[n + 1]);
  return o;
}, xn = (e, t, r, o, n, i) => {
  if (!oo(e, t, r, o))
    return;
  const l = e.columns[o + 1], d = it(l);
  if (!d)
    return;
  const h = uo(e), c = o < h ? 0 : h;
  for (let m = 1; m <= qn; m += 1) {
    const p = o - m;
    if (p < c)
      break;
    const g = e.columns[p + 1];
    if (!kt(g))
      break;
    const f = t[Ze(p)];
    if (!Lr(f)) {
      if (!oo(e, t, r, p))
        break;
      continue;
    }
    const v = co(r, p), y = e.cellCache.get(v), C = {
      ...Ye(y, n) || {},
      horizontalAlign: y?.horizontalAlign || g?.align,
      verticalAlign: y?.verticalAlign || g?.verticalAlign
    }, $ = no(e, t, r, p, g, C, f, n, i);
    if (!$)
      return;
    const V = Es(e, p, o), W = $.left, S = $.left + $.width, F = V, Y = V + d;
    return W < Y && S > F ? {
      value: f,
      style: C,
      overflowLayout: {
        left: $.left - V,
        width: $.width
      }
    } : void 0;
  }
}, rt = (e) => e ? e.width * 100 + (es[e.style] || 1) : 0, Cs = (e, t, r, o, n) => {
  const i = Ye(e.cellCache.get(Ie(t - 1, r + 1)), n), l = Ye(e.cellCache.get(Ie(t + 1, r + 1)), n), d = Ye(e.cellCache.get(Ie(t, r)), n), h = Ye(e.cellCache.get(Ie(t, r + 2)), n), c = rt(o.borderTop) >= rt(i?.borderBottom) ? o.borderTop : void 0, m = rt(o.borderBottom) > rt(l?.borderTop) ? o.borderBottom : void 0, p = rt(o.borderLeft) >= rt(d?.borderRight) ? o.borderLeft : void 0, g = rt(o.borderRight) > rt(h?.borderLeft) ? o.borderRight : void 0;
  return {
    ...o,
    borderTop: c,
    borderRight: g,
    borderBottom: m,
    borderLeft: p
  };
}, Cr = (e, t, r) => {
  const o = e.createElement("span"), n = r.width / 2;
  return Object.assign(o.style, {
    position: "absolute",
    pointerEvents: "none",
    boxSizing: "border-box"
  }), t === "top" || t === "bottom" ? (Object.assign(o.style, {
    left: `${-n}px`,
    width: `calc(100% + ${r.width}px)`,
    height: "0"
  }), o.style[t] = `${-n}px`, o.style.borderTop = `${r.width}px ${r.style} ${r.color}`) : (Object.assign(o.style, {
    top: `${-n}px`,
    height: `calc(100% + ${r.width}px)`,
    width: "0"
  }), o.style[t] = `${-n}px`, o.style.borderLeft = `${r.width}px ${r.style} ${r.color}`), o;
}, oi = (e, t, r, o) => {
  var n;
  const i = e.createElement("span");
  if (Object.assign(i.style, {
    position: "relative",
    zIndex: "1",
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
    display: "flex",
    alignItems: bs(r.verticalAlign),
    justifyContent: ws(r.horizontalAlign),
    padding: `0 ${o}px`,
    overflow: "hidden",
    textOverflow: r.wrapText ? "clip" : "ellipsis",
    whiteSpace: r.wrapText ? "pre-wrap" : "nowrap",
    wordBreak: r.wrapText ? "break-word" : "normal",
    lineHeight: `${Bn}`,
    textAlign: r.horizontalAlign || "left",
    color: r.color || "inherit",
    font: r.font || to,
    transform: r.shrinkToFit ? "scale(0.92)" : "none",
    transformOrigin: `${r.horizontalAlign || "left"} center`
  }), !((n = r.richText) === null || n === void 0) && n.length) {
    const l = e.createElement("span");
    l.dataset.fileViewerRichText = "true", Object.assign(l.style, {
      display: "inline-block",
      maxWidth: "100%",
      minWidth: "0",
      whiteSpace: "inherit",
      wordBreak: "inherit"
    }), r.richText.forEach((d) => {
      const h = e.createElement("span");
      h.textContent = d.text, h.dataset.fileViewerRichTextRun = "true", d.fontFamily && (h.style.fontFamily = d.fontFamily), d.fontSize && (h.style.fontSize = `${d.fontSize}px`), d.color && (h.style.color = d.color), d.bold && (h.style.fontWeight = "bold"), d.italic && (h.style.fontStyle = "italic");
      const c = [
        d.underline ? "underline" : "",
        d.strike ? "line-through" : ""
      ].filter(Boolean);
      c.length && (h.style.textDecoration = c.join(" ")), d.verticalAlign && (h.style.verticalAlign = d.verticalAlign), l.appendChild(h);
    }), i.appendChild(l);
  } else
    i.textContent = ho(t);
  return i;
}, Ss = (e, t, r, o, n) => {
  const i = Ye(r, n) || {}, l = oi(e, t, { ...i, font: i.font || Tr(n) }, Fe(Nr, n));
  return Object.assign(l.style, { width: `${o}px`, height: "auto", minHeight: "0", overflow: "visible", alignItems: "flex-start", transform: "none" }), l;
}, Ms = (e, t) => {
  var r;
  t && Object.assign(e.style, {
    position: "absolute",
    left: `${t.left}px`,
    top: `${(r = t.top) !== null && r !== void 0 ? r : 0}px`,
    width: `${t.width}px`,
    height: t.height === void 0 ? "100%" : `${t.height}px`,
    overflow: "hidden",
    textOverflow: "clip"
  });
}, As = (e, t, r, o, n, i, l) => {
  const d = e.ownerDocument;
  e.replaceChildren(), Object.assign(e.style, {
    pointerEvents: "none",
    overflow: i ? "hidden" : "visible",
    background: "transparent"
  });
  const h = d.createDocumentFragment();
  if (n) {
    const c = oi(d, o, r, Fe(Nr, l));
    Ms(c, i), h.appendChild(c);
  }
  t.borderTop && h.appendChild(Cr(d, "top", t.borderTop)), t.borderRight && h.appendChild(Cr(d, "right", t.borderRight)), t.borderBottom && h.appendChild(Cr(d, "bottom", t.borderBottom)), t.borderLeft && h.appendChild(Cr(d, "left", t.borderLeft)), e.appendChild(h);
}, ks = (e) => {
  if (!Array.isArray(e))
    return;
  const t = e.flatMap((r) => {
    if (!r || typeof r != "object")
      return [];
    const o = r;
    if (typeof o.text != "string" || !o.text)
      return [];
    const n = typeof o.fontSize == "number" && Number.isFinite(o.fontSize) && o.fontSize > 0 ? o.fontSize : void 0;
    return [{
      text: o.text,
      ...typeof o.fontFamily == "string" && o.fontFamily ? { fontFamily: o.fontFamily } : {},
      ...n ? { fontSize: n } : {},
      ...typeof o.color == "string" && o.color ? { color: o.color } : {},
      ...o.bold ? { bold: !0 } : {},
      ...o.italic ? { italic: !0 } : {},
      ...o.underline ? { underline: !0 } : {},
      ...o.strike ? { strike: !0 } : {},
      ...o.verticalAlign === "sub" || o.verticalAlign === "super" ? { verticalAlign: o.verticalAlign } : {}
    }];
  });
  return t.length ? t : void 0;
}, Rs = (e) => {
  var t;
  if (!e)
    return;
  const r = e.style || {}, o = {}, n = ks(e.richText);
  n && (o.richText = n), r.backgroundColor && (o.backgroundColor = r.backgroundColor), r.color ? o.color = r.color : r.backgroundColor && H(r.backgroundColor).isDark() && (o.color = "#ffffff");
  const i = ss(r);
  i ? o.font = i : r.backgroundColor && H(r.backgroundColor).isDark() && (o.font = `bold ${sr}px ${ar}`);
  const l = Er(r, "Top");
  l && (o.borderTop = l);
  const d = Er(r, "Right");
  d && (o.borderRight = d);
  const h = Er(r, "Bottom");
  h && (o.borderBottom = h);
  const c = Er(r, "Left");
  c && (o.borderLeft = c);
  const m = Qn(e.className);
  m && (o.horizontalAlign = m);
  const p = ei(e.className);
  if (p && (o.verticalAlign = p), mn(e.className, "htWrap") && (o.wrapText = !0), mn(e.className, "htShrink") && (o.shrinkToFit = !0), !(!(!((t = o.richText) === null || t === void 0) && t.length) && !o.backgroundColor && !o.color && !o.font && !ro(o) && !ri(o)))
    return o;
}, Ts = ({ hostHeight: e, darkMode: t = !1, resizableColumns: r = !1, resizableRows: o = !1, comments: n = [], showComment: i, commentLabel: l, copySelection: d, searchCell: h, getRowPosition: c, getFrozenRowCount: m, requestMergeAnchor: p, sheetDefaults: g, virtualState: f, zoomScale: v = 1 }) => {
  const y = new Map(n.map((I) => [Ie(I.row, I.col + 1), I])), C = Ht(v), $ = Fe(Nr, C), V = Fe(At, C), W = Fe(ft(g.rowHeight, g.rowHeight), C), S = Fe(g.colWidth, C), F = os(C, t), Y = ns(C, t), A = uo(f), re = f.columns.length, G = new Uint32Array(re + 1);
  for (let I = 0; I < re; I += 1)
    G[I + 1] = G[I] + (kt(f.columns[I]) ? 1 : 0);
  let ve = A + 1, j = 0, ee = 0;
  const ye = (I, z) => {
    for (let _ = I; _ < z; _ += 1) {
      const E = f.rows[_];
      if (!E || !ut(E))
        return !0;
    }
    return !1;
  }, D = (I, z, _) => {
    const E = Yt(I, z, _), L = f.mergeCoveredMap.get(E) || E, R = f.mergeStartMap.get(L);
    if (!R)
      return;
    const B = R.row + R.rowspan, Q = I < ee, T = Q ? Math.min(ee, B) : B;
    let P = Q ? R.row : Math.max(R.row, j, ee);
    const N = f.rows[I];
    if (I < P || I >= T || N && ut(N))
      return;
    for (; P < I; ) {
      const _e = f.rows[P];
      if (!_e || !ut(_e))
        break;
      P += 1;
    }
    if (I !== P)
      return;
    const J = St(_, z) + 1, te = Math.min(R.col + R.colspan, re), X = J <= A, q = X ? Math.min(A + 1, te) : te, ae = X ? R.col : Math.max(R.col, ve, A + 1);
    if (J < ae || J >= q || G[J] !== G[ae] || G[J] === G[J + 1])
      return;
    const xe = T - P, se = G[q] - G[J];
    if (!(xe === R.rowspan && se === R.colspan))
      return {
        merge: R,
        anchorKey: L,
        top: P,
        bottom: T,
        left: J,
        rowspan: xe,
        colspan: se,
        atTopEdge: !ye(R.row, P),
        atBottomEdge: !ye(T, B),
        atLeftEdge: G[J] === G[R.col],
        atRightEdge: G[q] === G[te]
      };
  }, we = (I) => {
    var z, _;
    const { merge: E, top: L, left: R, rowspan: B } = I;
    let Q = 0, T = 0;
    for (let q = E.col; q < Math.min(E.col + E.colspan, re); q += 1) {
      const ae = f.columns[q], xe = kt(ae) ? Fe(it(ae), C) : 0;
      Q += xe, q < R && (T += xe);
    }
    if (B === E.rowspan)
      return { left: -T, width: Q };
    const P = c?.(E.row), N = c?.(L), J = c?.(E.row + E.rowspan - 1);
    if (P && N && J)
      return { left: -T, width: Q, top: P.top - N.top, height: J.bottom - P.top };
    let te = 0, X = 0;
    for (let q = E.row; q < E.row + E.rowspan; q += 1) {
      const ae = (_ = (z = f.rows[q]) === null || z === void 0 ? void 0 : z._height) !== null && _ !== void 0 ? _ : W;
      te += ae, q < L && (X += ae);
    }
    return { left: -T, width: Q, top: -X, height: te };
  }, Ce = ({ row: I, rowIndex: z, colIndex: _, column: E, visibleLeafColumns: L, headIndex: R }) => {
    var B;
    if (j = Math.max(R ?? 0, 0), ee = (B = m?.()) !== null && B !== void 0 ? B : 0, L?.length) {
      const N = L.filter((J) => J.key !== so && !J.fixed && kt(J));
      N.length && (ve = Math.min(...N.map((J) => St(J, 1) + 1)));
    }
    if (_ === 0)
      return;
    const Q = Yt(z, _, E), T = D(z, _, E);
    if (T)
      return { rowspan: T.rowspan, colspan: T.colspan };
    if (f.mergeCoveredMap.has(Q))
      return { rowspan: 0, colspan: 0 };
    const P = f.mergeStartMap.get(Q);
    if (P)
      return ut(I) || !kt(f.columns[P.col]) ? { rowspan: 0, colspan: 0 } : {
        rowspan: P.rowspan,
        colspan: P.colspan
      };
  }, Re = () => F, Ne = ({ row: I, rowIndex: z, colIndex: _, column: E }) => {
    var L;
    if (_ === 0)
      return F;
    const R = I;
    if (ut(R))
      return;
    const B = D(z, _, E), Q = (L = B?.merge.row) !== null && L !== void 0 ? L : z, T = Q === z ? R : f.rows[Q];
    if (qr(T) !== Ke.Loaded)
      return Y;
    const P = Ye(f.cellCache.get(B?.anchorKey || Yt(z, _, E)), C), N = h?.(Q, B ? B.merge.col - 1 : St(E, _));
    return N ? { ...P, backgroundColor: N === "active" ? "#ffbf47" : "#fff1a8", color: "#202124" } : P;
  }, Se = ({ row: I, rowIndex: z, colIndex: _, column: E, value: L }) => {
    var R;
    const B = I;
    if (_ === 0 || ut(B))
      return;
    const Q = Yt(z, _, E), T = D(z, _, E);
    if (f.mergeCoveredMap.has(Q) && !T)
      return;
    const P = (R = T?.merge.row) !== null && R !== void 0 ? R : z, N = P === z ? B : f.rows[P];
    if (!N || qr(N) !== Ke.Loaded) {
      P !== z && p?.(P);
      return;
    }
    const J = T?.anchorKey || Q, te = Ye(f.cellCache.get(J), C), X = T ? T.merge.col - 1 : St(E, _), q = T ? N[Ze(X)] : L, ae = typeof document > "u" ? void 0 : document, xe = T ? we(T) : no(f, B, z, X, E, te, q, C, ae), se = !T && !Lr(q) ? xn(f, B, z, X, C, ae) : void 0, _e = h?.(P, X), Be = wn(te, E) || !!xe || !!se || !!_e;
    let oe = y.get(J);
    if (oe && T) {
      const K = T.merge.col <= A && T.left > A && G[Math.min(A + 1, re)] > G[T.merge.col], ue = T.merge.row < ee && T.top >= ee && ye(T.merge.row, ee);
      (K || ue) && (oe = void 0);
    }
    if (!(!ro(te) && !Be && !oe))
      return ((K) => {
        const ue = {
          ...te || {},
          font: te?.font || Tr(C),
          color: _e ? "#202124" : te?.color,
          horizontalAlign: te?.horizontalAlign || E?.align,
          verticalAlign: te?.verticalAlign || E?.verticalAlign
        }, ne = ro(te) ? Cs(f, P, X, ue, C) : ue, me = T ? {
          ...ne,
          borderTop: T.atTopEdge ? ne.borderTop : void 0,
          borderBottom: T.atBottomEdge ? ne.borderBottom : void 0,
          borderLeft: T.atLeftEdge ? ne.borderLeft : void 0,
          borderRight: T.atRightEdge ? ne.borderRight : void 0
        } : ne;
        if (As(K, me, se?.style || ne, se ? se.value : q, Be, se?.overflowLayout || xe, C), oe) {
          K.style.pointerEvents = "auto";
          const ie = K.ownerDocument.createElement("button");
          ie.type = "button", ie.className = "excel-comment-indicator", ie.dataset.cell = oe.address, ie.dataset.kind = oe.kind, ie.dataset.resolved = String(oe.resolved), ie.setAttribute("aria-label", l?.(oe) || oe.address);
          const lr = (Me) => {
            Me.stopPropagation(), i?.(oe, ie);
          };
          ie.addEventListener("pointerdown", (Me) => Me.stopPropagation()), ie.addEventListener("click", lr), ie.addEventListener("keydown", (Me) => {
            (Me.key === "Enter" || Me.key === " ") && (Me.preventDefault(), lr(Me));
          });
          let mt;
          ie.addEventListener("pointerenter", () => {
            mt = setTimeout(() => {
              ie.isConnected && i?.(oe, ie, !1);
            }, 250);
          }), ie.addEventListener("pointerleave", () => clearTimeout(mt)), K.append(ie);
        }
        K.style.boxShadow = _e === "active" ? "inset 0 0 0 2px #9a5700" : "", _e ? (K.dataset.spreadsheetSearch = _e, K.dataset.spreadsheetRow = `${P}`, K.dataset.spreadsheetCol = `${X}`, K.style.background = _e === "active" ? "#ffbf47" : "#fff1a8") : (delete K.dataset.spreadsheetSearch, delete K.dataset.spreadsheetRow, delete K.dataset.spreadsheetCol);
      });
  };
  return {
    ROW_KEY: lo,
    DISABLED: !0,
    HEIGHT: e > 0 ? e : 240,
    MAX_HEIGHT: e > 0 ? e : 240,
    HEADER_HEIGHT: V,
    CELL_HEIGHT: W,
    CELL_WIDTH: S,
    CELL_PADDING: $,
    CELL_LINE_HEIGHT: Bn,
    COLUMNS_VERTICAL_ALIGN: "middle",
    HEADER_FONT: Zn(C),
    BODY_FONT: Tr(C),
    BORDER_RADIUS: 0,
    BORDER_COLOR: t ? Ka : qa,
    HEADER_BG_COLOR: t ? Gn : Xn,
    BODY_BG_COLOR: t ? un : "#ffffff",
    HEADER_TEXT_COLOR: t ? Yn : Un,
    BODY_TEXT_COLOR: t ? fn : "#202124",
    READONLY_COLOR: t ? un : "#ffffff",
    READONLY_TEXT_COLOR: t ? fn : "#202124",
    EDIT_BG_COLOR: t ? "#18212f" : "#ffffff",
    PLACEHOLDER_COLOR: t ? "#94a3b8" : "#8a94a3",
    SCROLLER_COLOR: t ? "#475569" : "#c1c7d0",
    SCROLLER_TRACK_SIZE: Kn,
    SCROLLER_FOCUS_COLOR: t ? "#64748b" : "#9aa0a6",
    SELECT_ROW_COL_BG_COLOR: Za,
    SELECT_AREA_COLOR: "rgba(33, 163, 102, 0.14)",
    SELECT_BORDER_COLOR: Ut,
    AUTOFILL_POINT_BORDER_COLOR: Ut,
    ENABLE_SELECTOR: !0,
    ENABLE_SELECTOR_SINGLE: !1,
    ENABLE_SELECTOR_SPAN_COL: !0,
    ENABLE_SELECTOR_SPAN_ROW: !0,
    ENABLE_SELECTOR_ALL_ROWS: !0,
    ENABLE_SELECTOR_ALL_COLS: !0,
    SELECTOR_AREA_MIN_X: Ja,
    ENABLE_CONTEXT_MENU: !1,
    ENABLE_HEADER_CONTEXT_MENU: !1,
    ENABLE_AUTOFILL: !0,
    ENABLE_AUTOFILL_SPAN_COL: !0,
    ENABLE_AUTOFILL_SPAN_ROW: !0,
    ENABLE_PASTER: !1,
    ENABLE_HISTORY: !1,
    ENABLE_RESIZE_COLUMN: r,
    ENABLE_RESIZE_COLUMN_TEXT: r,
    RESIZE_COLUMN_LINE_COLOR: Ut,
    RESIZE_COLUMN_TEXT_BG_COLOR: Ut,
    RESIZE_COLUMN_MIN_WIDTH: Vn,
    ENABLE_RESIZE_ROW: o,
    RESIZE_ROW_LINE_COLOR: Ut,
    RESIZE_ROW_MIN_HEIGHT: Fe(jn, C),
    ENABLE_KEYBOARD: !0,
    ENABLE_FINDER: !1,
    ENABLE_COPY: !0,
    BEFORE_COPY_METHOD: d ? (I) => {
      d(I);
    } : void 0,
    BEFORE_AUTOFILL_DATA_METHOD: () => [],
    SPAN_METHOD: Ce,
    HEADER_CELL_STYLE_METHOD: Re,
    BODY_CELL_STYLE_METHOD: Ne,
    BODY_CELL_RENDER_METHOD: Se,
    BODY_CELL_FORMATTER_METHOD: ({ row: I, rowIndex: z, colIndex: _, column: E, value: L }) => {
      if (ut(I))
        return "";
      if (_ === 0) {
        const J = z + 1 - f.indexOffset;
        return J > 0 ? `${J}` : "";
      }
      if (qr(I) !== Ke.Loaded || D(z, _, E))
        return "";
      const R = I, B = Ye(f.cellCache.get(Yt(z, _, E)), C), Q = St(E, _), T = typeof document > "u" ? void 0 : document, P = no(f, R, z, Q, E, B, L, C, T), N = Lr(L) ? void 0 : xn(f, R, z, Q, C, T);
      return wn(B, E) || P || N || h?.(z, Q) || L == null ? "" : `${L}`;
    }
  };
}, Ls = 32, Hs = 2048, yn = 1024 * 1024, Kr = (e, t) => {
  var r;
  return !e.autoHeightDisabled && !e.fixedHeightRows.has(t) && !e.rowHeightOverrides.has(t) && ((r = e.sourceRowHeights.get(t)) !== null && r !== void 0 ? r : e.defaults.rowHeight) > 0.1;
}, Fs = (e) => {
  var t, r, o;
  const n = e.host.ownerDocument, i = n.defaultView, l = n.createElement("div");
  l.dataset.spreadsheetAutoHeight = "true", l.setAttribute("aria-hidden", "true"), l.inert = !0, Object.assign(l.style, {
    position: "absolute",
    left: "0",
    top: "0",
    width: "0",
    height: "0",
    overflow: "hidden",
    visibility: "hidden",
    pointerEvents: "none",
    contain: "layout style"
  }), e.host.append(l);
  const d = /* @__PURE__ */ new Map();
  let h = 0, c = 0, m = !1, p = 0, g = e.getState(), f = e.getZoom(), v = [];
  const y = /* @__PURE__ */ new Set(), C = (A, re) => {
    if (!(A.length > yn / 16 || re <= 0))
      for (d.has(A) && (h -= A.length), d.delete(A), d.set(A, re), h += A.length; d.size > Hs || h > yn; ) {
        const G = d.keys().next().value;
        if (G === void 0)
          break;
        d.delete(G), h -= G.length;
      }
  }, $ = () => {
    !m && !c && v.length && i && (c = i.requestAnimationFrame(V));
  };
  function V() {
    var A;
    if (c = 0, m || g !== e.getState() || f !== e.getZoom())
      return;
    const re = p, G = /* @__PURE__ */ new Map(), ve = new Map($r(g.columns, f).map((D) => [
      `${D.key}`,
      D
    ])), j = [];
    let ee = 0;
    const ye = i?.performance.now() || 0;
    for (; v.length && ee < Ls && (!ee || (i?.performance.now() || 0) - ye < 8); ) {
      const D = v[0];
      if (!Kr(g, D.row)) {
        v.shift(), y.delete(D.row), ee++;
        continue;
      }
      if (D.index >= D.columns.length) {
        v.shift(), y.delete(D.row), G.set(D.row, D.height), ee++;
        continue;
      }
      const we = D.columns[D.index++];
      ee++;
      const Ce = ve.get(Ze(we)), Re = Number(Ce?.width), Ne = Ie(D.row, we + 1), Se = g.cellCache.get(Ne), I = (A = g.rows[D.row]) === null || A === void 0 ? void 0 : A[Ze(we)];
      if (!Se?.wrapText || !Ce || Ce.hide || !(Re > 0) || I === void 0 || I === null || I === "" || g.mergeStartMap.has(Ne) || g.mergeCoveredMap.has(Ne))
        continue;
      const z = JSON.stringify([f, Re, I, Se]), _ = d.get(z);
      if (_ !== void 0) {
        d.delete(z), d.set(z, _), D.height = Math.max(D.height, _ / f);
        continue;
      }
      const E = Ss(n, I, Se, Re, f);
      l.append(E), j.push({ job: D, key: z, probe: E });
    }
    for (const D of j) {
      const we = Math.ceil(Math.max(D.probe.getBoundingClientRect().height, D.probe.scrollHeight));
      we > 0 && (C(D.key, we), D.job.height = Math.max(D.job.height, we / f));
    }
    l.replaceChildren();
    for (const D of j)
      y.has(D.job.row) || G.set(D.job.row, D.job.height);
    if (v[0] && v[0].index >= v[0].columns.length) {
      const D = v.shift();
      y.delete(D.row), G.set(D.row, D.height);
    }
    if (!(m || re !== p || g !== e.getState() || f !== e.getZoom())) {
      for (const [D] of G)
        Kr(g, D) || G.delete(D);
      G.size && e.commit(G), $();
    }
  }
  const W = (A) => {
    var re;
    if (m)
      return;
    (g !== e.getState() || f !== e.getZoom()) && S(!1);
    const G = e.getFirstVisibleRow(), ve = [...A].sort((j, ee) => Math.abs(j - G) - Math.abs(ee - G));
    for (const j of ve) {
      if (y.has(j) || !Kr(g, j))
        continue;
      const ee = [...g.autoHeightCells.get(j) || []];
      !ee.length && !g.autoRowHeights.has(j) || (y.add(j), v.push({
        row: j,
        columns: ee,
        index: 0,
        height: (re = g.sourceRowHeights.get(j)) !== null && re !== void 0 ? re : g.defaults.rowHeight
      }));
    }
    $();
  };
  function S(A = !1) {
    p++, c && i && i.cancelAnimationFrame(c), c = 0, v = [], y.clear(), l.replaceChildren(), g = e.getState(), f = e.getZoom(), A && (d.clear(), h = 0);
  }
  const F = (A = !1) => {
    S(A), W(/* @__PURE__ */ new Set([
      ...g.autoHeightCells.keys(),
      ...g.autoRowHeights.keys()
    ]));
  }, Y = () => F(!0);
  return (r = (t = n.fonts) === null || t === void 0 ? void 0 : t.addEventListener) === null || r === void 0 || r.call(t, "loadingdone", Y), (o = n.fonts) === null || o === void 0 || o.ready.then(() => {
    m || Y();
  }).catch(() => {
  }), {
    enqueue: W,
    invalidate: F,
    cancel: () => S(!1),
    destroy() {
      var A, re;
      m || (m = !0, S(!0), l.remove(), (re = (A = n.fonts) === null || A === void 0 ? void 0 : A.removeEventListener) === null || re === void 0 || re.call(A, "loadingdone", Y));
    }
  };
}, Ns = {
  title: "spreadsheet.comments.title",
  close: "spreadsheet.comments.close",
  note: "spreadsheet.comments.note",
  thread: "spreadsheet.comments.thread",
  resolved: "spreadsheet.comments.resolved",
  unknown: "spreadsheet.comments.unknown",
  empty: "spreadsheet.comments.empty",
  more: "spreadsheet.comments.more",
  open: "spreadsheet.comments.open",
  jump: "spreadsheet.comments.jump",
  warning: "spreadsheet.comments.warning",
  count: "spreadsheet.comments.count"
}, Os = ({ root: e, toolbar: t, body: r, options: o, i18n: n, navigate: i, getSheetId: l }) => {
  const d = e.ownerDocument, h = Dn(n || o), c = (_, E) => h(Ns[_], E), m = (_) => {
    var E;
    return _ instanceof (((E = d.defaultView) === null || E === void 0 ? void 0 : E.HTMLElement) || HTMLElement);
  };
  let p = [], g = !1, f = 30, v = "", y = null, C = null, $ = null, V = null;
  const W = d.createElement("button");
  W.type = "button", W.className = "excel-comments-toggle hidden", W.setAttribute("aria-expanded", "false");
  const S = d.createElement("aside");
  S.className = "excel-comments-panel hidden", S.setAttribute("aria-label", c("title"));
  const F = d.createElement("section");
  F.className = "excel-comment-popover hidden", F.setAttribute("role", "dialog"), F.setAttribute("aria-label", c("title")), F.tabIndex = -1;
  const Y = () => p.filter((_) => !_.hidden).flatMap((_) => (_.comments || []).map((E) => ({
    ...E,
    sheetId: _.id,
    sheetName: _.name,
    key: `${_.id}:${E.address}`
  }))), A = (_, E, L) => {
    const R = d.createElement(_);
    return R.textContent = E, L && (R.className = L), R;
  }, re = (_, E, L) => {
    const R = A("button", _, L);
    return R.type = "button", R.addEventListener("click", E), R;
  }, G = (_) => {
    const E = re("", _, "excel-comments-close");
    E.setAttribute("aria-label", c("close"));
    const L = d.createElementNS("http://www.w3.org/2000/svg", "svg");
    L.setAttribute("viewBox", "0 0 24 24"), L.setAttribute("width", "16"), L.setAttribute("height", "16"), L.setAttribute("aria-hidden", "true");
    const R = d.createElementNS("http://www.w3.org/2000/svg", "path");
    return R.setAttribute("d", "M6 6l12 12M18 6 6 18"), R.setAttribute("stroke", "currentColor"), R.setAttribute("stroke-width", "1.5"), R.setAttribute("stroke-linecap", "round"), L.append(R), E.append(L), E;
  }, ve = (_) => _ && _.sheetId === l() ? Array.from(e.querySelectorAll(".excel-comment-indicator")).find((E) => E.dataset.cell === _.address) : null, j = (_) => {
    const E = _.composedPath().find((L) => m(L) && L.classList.contains("excel-comment-indicator") && e.contains(L));
    C = E ? {
      element: E,
      address: E.dataset.cell || "",
      sheetId: l()
    } : null;
  }, ee = (_ = !1) => {
    F.classList.add("hidden"), V = null, _ && (ve(y) || W).focus({ preventScroll: !0 });
  }, ye = (_, E, { jump: L, close: R } = {}) => {
    const B = A("div", "", "excel-comment-heading"), Q = A("div", "", "excel-comment-location"), T = `${_.sheetName}!${_.address}`, P = L ? re(T, L, "excel-comment-cell excel-comment-jump") : A("span", T, "excel-comment-cell");
    P.title = T, L && P.setAttribute("aria-label", c("jump", { cell: T })), L && (P.textContent = _.address), Q.append(P, A("span", _.resolved ? c("resolved") : c(_.kind), "excel-comment-kind")), B.append(Q), R && B.append(R), E.append(B);
    for (const N of _.messages) {
      const J = A("div", "", "excel-comment-message"), te = A("div", "", "excel-comment-metadata");
      te.append(A("strong", N.author || c("unknown")));
      const X = N.createdAt ? new Date(N.createdAt) : null;
      if (X && Number.isFinite(X.getTime())) {
        const q = A("time", h.formatDateTime(X, {
          dateStyle: "medium",
          timeStyle: "short"
        }));
        q.dateTime = X.toISOString(), q.title = h.formatDateTime(X), te.append(q);
      }
      J.append(te, A("p", N.text)), E.append(J);
    }
  }, D = (_ = !1, E = "") => {
    var L, R, B, Q;
    const T = e.querySelector(":focus"), P = T && S.contains(T) ? (L = T.closest("[data-entry-key]")) === null || L === void 0 ? void 0 : L.dataset.entryKey : "", N = T && S.contains(T) && T.classList.contains("excel-comments-close"), J = T && S.contains(T) && T.dataset.action === "more", te = $?.scrollTop || 0;
    S.replaceChildren();
    const X = A("div", "", "excel-comments-header");
    X.append(A("h2", c("title"), "excel-comments-title"), G(() => we(!1))), S.append(X);
    const q = A("div", "", "excel-comments-list"), ae = Y();
    if (g) {
      const K = A("p", c("warning"), "excel-comments-warning");
      K.setAttribute("role", "status"), q.append(K);
    }
    !ae.length && !g && q.append(A("p", c("empty")));
    let xe, se;
    const _e = new Set(ae.map((K) => K.sheetId)).size > 1;
    for (const K of ae.slice(0, f)) {
      if (xe !== K.sheetId) {
        xe = K.sheetId;
        const ne = A("section", "", "excel-comments-sheet-group");
        _e && ne.append(A("h3", K.sheetName, "excel-comments-sheet-title")), se = A("ul", "", "excel-comments-sheet-entries"), ne.append(se), q.append(ne);
      }
      const ue = A("li", "", "excel-comment-card");
      ue.dataset.entryKey = K.key, ue.setAttribute("aria-current", String(K.key === v)), ue.dataset.selected = String(K.key === v), ye(K, ue, {
        jump: () => {
          v = K.key, i(K), D(!0);
        }
      }), se?.append(ue);
    }
    if (ae.length > f) {
      const K = re(c("more"), () => {
        var ue;
        const ne = (ue = ae[f]) === null || ue === void 0 ? void 0 : ue.key;
        f += 30, D(!1, ne);
      }, "excel-comment-jump");
      K.dataset.action = "more", q.append(K);
    }
    S.append(q), $ = q, q.scrollTop = te;
    const Be = E || (_ ? v : P), oe = Array.from(q.querySelectorAll("[data-entry-key]")).find((K) => K.dataset.entryKey === Be);
    oe ? ((E || _) && oe.scrollIntoView({ block: "nearest" }), (R = oe.querySelector("button")) === null || R === void 0 || R.focus({ preventScroll: !0 })) : N || P ? (B = S.querySelector(".excel-comments-close")) === null || B === void 0 || B.focus({ preventScroll: !0 }) : J && ((Q = q.querySelector("[data-action=more]") || S.querySelector(".excel-comments-close")) === null || Q === void 0 || Q.focus({ preventScroll: !0 }));
  }, we = (_) => {
    var E;
    ee(), S.classList.toggle("hidden", !_), W.setAttribute("aria-expanded", String(_)), _ ? (D(), (E = S.querySelector("button")) === null || E === void 0 || E.focus()) : W.focus();
  }, Ce = () => {
    if (!V)
      return;
    const { entry: _, anchor: E } = V;
    F.replaceChildren();
    const L = G(() => ee(!0));
    ye(_, F, { close: L }), F.classList.remove("hidden");
    const R = e.getBoundingClientRect(), B = E.getBoundingClientRect(), Q = Math.min(320, R.width - 16);
    F.style.width = `${Q}px`, F.style.left = `${Math.max(8, Math.min(B.right - R.left - Q, R.width - Q - 8))}px`;
    const T = F.getBoundingClientRect().height;
    F.style.top = `${Math.max(8, Math.min(B.bottom - R.top + 6, R.height - T - 8))}px`;
  }, Re = () => {
    var _;
    for (const L of e.querySelectorAll(".excel-comment-indicator")) {
      const R = L.dataset.cell;
      R && L.setAttribute("aria-label", c("open", { cell: R }));
    }
    S.setAttribute("aria-label", c("title")), F.setAttribute("aria-label", c("title"));
    const E = Y().length;
    if (W.textContent = c("count", { count: E }), W.classList.toggle("hidden", !E && !g), W.getAttribute("aria-expanded") === "true" && D(), V) {
      const L = !!F.querySelector(".excel-comments-close:focus"), R = F.scrollTop;
      Ce(), F.scrollTop = R, L && ((_ = F.querySelector(".excel-comments-close")) === null || _ === void 0 || _.focus({ preventScroll: !0 }));
    }
  };
  W.addEventListener("click", () => we(W.getAttribute("aria-expanded") !== "true"));
  const Ne = (_) => {
    _.key === "Escape" && (F.classList.contains("hidden") ? !S.classList.contains("hidden") && _.composedPath().includes(e) && (we(!1), _.stopPropagation()) : (ee(_.composedPath().includes(F)), _.stopPropagation()));
  }, Se = (_) => {
    !_.composedPath().includes(F) && !_.composedPath().some((E) => m(E) && E.classList.contains("excel-comment-indicator")) && ee();
  }, I = e.getRootNode();
  I.addEventListener("focusin", j, !0), I !== d && d.addEventListener("focusin", j, !0), d.addEventListener("keydown", Ne, !0), d.addEventListener("pointerdown", Se), r.append(S), t.prepend(W), e.append(F);
  const z = n?.subscribe(Re);
  return {
    restoreCellFocus() {
      if (!C || C.element.isConnected)
        return;
      const _ = ve(C);
      C = null, _?.focus({ preventScroll: !0 });
    },
    update(_, E = !1) {
      p === _ && g === E || (p = _, g = E, Re());
    },
    label: c,
    hide: () => ee(),
    show(_, E, L, R = !0) {
      const B = {
        ..._,
        sheetId: E.id,
        sheetName: E.name,
        key: `${E.id}:${_.address}`
      };
      y = { address: _.address, sheetId: E.id }, v = B.key, V = { entry: B, anchor: L }, Ce(), R && F.focus({ preventScroll: !0 });
    },
    destroy() {
      z?.(), V = null, I.removeEventListener("focusin", j, !0), I !== d && d.removeEventListener("focusin", j, !0), d.removeEventListener("keydown", Ne, !0), d.removeEventListener("pointerdown", Se);
    }
  };
}, $s = `
.excel-wrapper .excel-comments-panel,.excel-wrapper .excel-comment-popover{--excel-comment-gutter:16px}
.excel-wrapper .excel-body{display:flex;position:relative;flex:1;min-height:0;min-width:0}
.excel-wrapper .excel-body .table-wrapper{width:auto;min-width:0;flex:1}
.excel-wrapper .excel-comments-toggle{align-self:flex-start;flex-shrink:0;border:0;border-radius:6px;background:transparent;min-height:32px;padding:4px 8px;color:inherit;font:inherit;font-size:12px;cursor:pointer}
.excel-wrapper .excel-comments-toggle:hover{background:#e8edf2}
.excel-wrapper .excel-comments-toggle[aria-expanded=true]{background:#e8edf2;color:#1f2937}
.excel-wrapper .excel-comments-panel{display:flex;flex-direction:column;width:min(360px,42%);min-width:220px;flex-shrink:0;border-left:1px solid #e5e7eb;background:#fff;color:#1f2937;font-size:14px}
.excel-wrapper .excel-comments-header{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;box-sizing:border-box;padding:8px var(--excel-comment-gutter)}
.excel-wrapper .excel-comments-title{margin:0;font-size:14px;line-height:20px;font-weight:600}
.excel-wrapper .excel-comments-list{display:flex;flex-direction:column;gap:8px;overflow:auto;padding:4px 0 16px;min-height:0;scroll-padding:8px}
.excel-wrapper .excel-comments-sheet-group{display:flex;flex-direction:column;gap:4px;min-width:0}
.excel-wrapper .excel-comments-sheet-title{margin:0;padding:8px var(--excel-comment-gutter);font-size:12px;line-height:16px;font-weight:500;color:#64748b;overflow-wrap:anywhere}
.excel-wrapper .excel-comments-sheet-entries{display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;min-width:0}
.excel-wrapper .excel-comments-list>p{margin:0;padding:8px var(--excel-comment-gutter)}
.excel-wrapper .excel-comment-card{display:flex;flex-direction:column;gap:8px;min-width:0;padding:12px var(--excel-comment-gutter);border:0;background:transparent;overflow-wrap:anywhere}
.excel-wrapper .excel-comment-card[data-selected=true]{background:#f1f5f9}
.excel-wrapper .excel-comment-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;min-width:0}
.excel-wrapper .excel-comment-location{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px;min-width:0;flex:1}
.excel-wrapper .excel-comment-cell{font-size:14px;font-weight:500;line-height:20px;min-width:0;max-width:100%;overflow-wrap:anywhere}
.excel-wrapper .excel-comment-kind{font-size:12px;line-height:16px;color:#64748b}
.excel-wrapper .excel-comment-message{display:flex;flex-direction:column;gap:4px;min-width:0}
.excel-wrapper .excel-comment-metadata{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px;row-gap:2px;min-width:0;font-size:12px;line-height:20px;color:#64748b}
.excel-wrapper .excel-comment-metadata strong{min-width:0;max-width:100%;color:#1f2937;font-size:14px;font-weight:500;overflow-wrap:anywhere}
.excel-wrapper .excel-comment-message p{margin:0;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:20px;font-size:14px;color:inherit}
.excel-wrapper .excel-comments-close{display:flex;align-items:center;justify-content:center;border:0;background:transparent;color:inherit;font:inherit;font-size:20px;width:28px;height:28px;padding:0;cursor:pointer;border-radius:4px;flex-shrink:0}
.excel-wrapper .excel-comments-close:hover{background:#e8edf2}
.excel-wrapper .excel-comment-jump{border:0;padding:0;background:transparent;color:#166534;font:inherit;font-size:14px;font-weight:500;line-height:20px;text-align:left;cursor:pointer;overflow-wrap:anywhere;min-height:24px}
.excel-wrapper .excel-comment-jump:hover{text-decoration:underline;text-underline-offset:3px}
.excel-wrapper .excel-comments-list>.excel-comment-jump{align-self:flex-start;padding:8px var(--excel-comment-gutter);font-size:12px}
.excel-wrapper .excel-comment-popover{position:absolute;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;outline:none;z-index:150;max-height:calc(100% - 16px);overflow:auto;padding:var(--excel-comment-gutter);border:1px solid #e5e7eb;border-radius:8px;background:#fff;color:#1f2937;box-shadow:0 8px 28px #0002;font-size:14px;overflow-wrap:anywhere}
.excel-wrapper .excel-comment-indicator{position:absolute;top:0;right:0;width:16px;height:16px;border:0;background:transparent;padding:0;pointer-events:auto;cursor:pointer;z-index:5}
.excel-wrapper .excel-comment-indicator::after{content:'';position:absolute;right:1px;top:1px;border-top:8px solid #7c3aed;border-left:8px solid transparent}
.excel-wrapper .excel-comment-indicator[data-kind=note]::after{border-top-color:#dc2626}
.excel-wrapper .excel-comment-indicator:focus-visible{outline:2px solid #2563eb;outline-offset:-2px}
.excel-wrapper .excel-comment-indicator[data-resolved=true]::after{border-top-color:#64748b}
.excel-wrapper .excel-comments-warning{margin:0;padding:8px var(--excel-comment-gutter);color:#92400e;font-size:12px}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comments-panel{background:#111827;color:#e5e7eb;border-color:#334155}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comment-popover{background:#18212f;color:#e5e7eb;border-color:#475569}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comment-card[data-selected=true],.excel-wrapper[data-spreadsheet-theme=dark] .excel-comments-close:hover,.excel-wrapper[data-spreadsheet-theme=dark] .excel-comments-toggle:hover{background:#243044}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comment-kind,.excel-wrapper[data-spreadsheet-theme=dark] .excel-comment-metadata{color:#94a3b8}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comment-metadata strong{color:#e5e7eb}
.excel-wrapper button:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comment-jump{color:#86efac}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comments-sheet-title{color:#94a3b8}
.excel-wrapper[data-spreadsheet-theme=dark] button:focus-visible{outline-color:#60a5fa}
.excel-wrapper[data-spreadsheet-theme=dark] .excel-comments-toggle[aria-expanded=true]{background:#243044;color:#e5e7eb}
@media(pointer:coarse){.excel-wrapper .excel-comment-jump{min-height:32px}}
@media(max-width:640px){.excel-wrapper .excel-body:has(>.excel-comments-panel:not(.hidden)){display:grid;grid-template-rows:minmax(0,55fr) minmax(0,45fr)}.excel-wrapper .excel-comments-panel{width:100%;min-width:0;min-height:0;border-left:0;border-top:1px solid #e5e7eb}.excel-wrapper[data-spreadsheet-theme=dark] .excel-comments-panel{border-color:#334155}}
`, Is = (e) => ["sheetId", "startRow", "startCol", "endRow", "endCol"].every((t) => {
  const r = e[t];
  return Number.isSafeInteger(r) && r >= 0;
}) && e.startRow <= e.endRow && e.startCol <= e.endCol && e.endRow < 1048576 && e.endCol < 16384, _n = (e) => ({
  ...e,
  zoom: e.zoom ? { ...e.zoom } : void 0,
  scroll: e.scroll ? { ...e.scroll } : void 0,
  navigation: e.navigation ? { ...e.navigation } : void 0,
  extra: e.extra ? { ...e.extra } : void 0,
  spreadsheet: e.spreadsheet ? {
    ...e.spreadsheet,
    range: e.spreadsheet.range ? { ...e.spreadsheet.range } : void 0
  } : void 0
}), Ds = (e) => {
  let t, r = "idle", o, n, i = 0, l = 0;
  const d = /* @__PURE__ */ new Set(), h = (f = r) => {
    var v;
    const y = _n(((v = e.getState) === null || v === void 0 ? void 0 : v.call(e)) || {});
    return {
      ...y,
      renderer: "spreadsheet-openxml",
      scale: e.getScale(),
      spreadsheet: {
        ...y.spreadsheet,
        range: o ? { ...o } : void 0,
        status: f
      }
    };
  }, c = (f, v = "viewer", y = n?.options.notify !== !1 && Date.now() >= l) => {
    if (y)
      for (const C of d)
        C({ state: h(), action: f, source: v, timestamp: Date.now() });
  }, m = (f) => {
    r = f;
    const v = n;
    n = void 0, v && (v.resolve(h()), c(v.options.action || "restore", v.options.source || "api", v.options.notify !== !1));
  }, p = (f = "cancelled") => {
    if (t === "disposed")
      return;
    const v = ++i, y = !!o, C = !!n;
    return f !== "cancelled" && (t = f), o = void 0, e.clearJump(), m(f), y && !C && c("restore", "viewer"), f === "disposed" && d.clear(), v;
  };
  return e.ready.catch(() => {
    t || p("failed");
  }), {
    provider: {
      getState: h,
      fit: e.fit,
      subscribe(f) {
        return t !== "disposed" && d.add(f), () => {
          d.delete(f);
        };
      },
      applyState(f, v = {}) {
        var y, C, $, V;
        if (t)
          return h(t);
        v.notify === !1 && (l = Date.now() + 180);
        const W = _n(f), S = (y = W.spreadsheet) === null || y === void 0 ? void 0 : y.range, F = p();
        if (F !== i || t)
          return h(t ?? "cancelled");
        if (S && !Is(S))
          return r = "rejected", h();
        const Y = (C = S?.sheetId) !== null && C !== void 0 ? C : ($ = W.spreadsheet) === null || $ === void 0 ? void 0 : $.sheetId;
        return Y !== void 0 && (!Number.isSafeInteger(Y) || Y < 0) ? (r = "rejected", h()) : ((V = e.onNavigate) === null || V === void 0 || V.call(e), F !== i || t ? h(t ?? "cancelled") : (r = "pending", new Promise((A) => {
          const re = { range: S, options: { ...v }, resolve: A };
          n = re;
          const G = () => n === re && !t, ve = () => {
            G() && p("failed");
          }, j = () => {
            if (G())
              try {
                S ? e.jump(S) : m("idle");
              } catch {
                ve();
              }
          };
          e.ready.then(() => {
            var ee;
            if (G()) {
              if (Y !== void 0 && !e.isVisibleSheet(Y)) {
                m("rejected");
                return;
              }
              try {
                const ye = (ee = e.restoreState) === null || ee === void 0 ? void 0 : ee.call(e, W, G);
                ye ? Promise.resolve(ye).then(j, ve) : j();
              } catch {
                ve();
              }
            }
          }, ve);
        })));
      }
    },
    cancel: p,
    notify: c,
    isPending: () => !!n?.range,
    prepare(f, v) {
      const y = n;
      return y?.range ? y.range.endRow >= f || y.range.endCol >= v ? (o = void 0, e.clearJump(), m("rejected"), null) : (o = { ...y.range }, () => {
        n === y && m("applied");
      }) : null;
    },
    contains(f, v, y) {
      return !!o && o.sheetId === f && v >= o.startRow && v <= o.endRow && y >= o.startCol && y <= o.endCol;
    }
  };
}, Ws = `
.excel-wrapper .excel-password-dialog{position:absolute;inset:0;z-index:1250;display:grid;place-items:center;overflow:auto;padding:16px;background:rgba(15,23,42,.56)}
.excel-wrapper .excel-password-dialog[hidden]{display:none}
.excel-wrapper .excel-password-card{display:grid;gap:14px;width:min(100%,380px);padding:22px;border-radius:14px;background:#fff;color:#172033;box-shadow:0 20px 54px rgba(0,0,0,.25)}
.excel-wrapper .excel-password-card h2,.excel-wrapper .excel-password-card p{margin:0}
.excel-wrapper .excel-password-card h2{font-size:17px;line-height:1.35}
.excel-wrapper .excel-password-card input{min-width:0;padding:10px 12px;border:1px solid #94a3b8;border-radius:8px;background:transparent;color:inherit;font:inherit}
.excel-wrapper .excel-password-card [role='alert']{font-size:13px;color:#b42318}
.excel-wrapper .excel-password-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}
.excel-wrapper .excel-password-actions button,.excel-wrapper .excel-password-retry{padding:7px 11px;border:1px solid currentColor;border-radius:8px;background:transparent;color:inherit;font:inherit;cursor:pointer}
.excel-wrapper .excel-password-actions button[type='submit']{border-color:#16653f;background:#16653f;color:#fff}
.excel-wrapper .excel-password-retry{margin-inline-start:10px}
.excel-wrapper .excel-password-card :focus-visible,.excel-wrapper .excel-password-retry:focus-visible{outline:2px solid #27845c;outline-offset:2px}
.excel-wrapper[data-spreadsheet-theme='dark'] .excel-password-card{background:#172033;color:#f8fafc}
.excel-wrapper[data-spreadsheet-theme='dark'] .excel-password-card [role='alert']{color:#fca5a5}
`;
function zs(e, t) {
  const r = e.createElement("div");
  r.className = "excel-password-dialog", r.hidden = !0, r.setAttribute("role", "dialog"), r.setAttribute("aria-modal", "true"), t.attr(r, "aria-label", "spreadsheet.password.title");
  const o = e.createElement("form");
  o.className = "excel-password-card";
  const n = t.text(e.createElement("h2"), "spreadsheet.password.title"), i = e.createElement("input");
  i.type = "password", i.autocomplete = "off", t.attr(i, "aria-label", "spreadsheet.password.title");
  const l = e.createElement("p");
  l.setAttribute("role", "alert");
  const d = e.createElement("div");
  d.className = "excel-password-actions";
  const h = t.text(e.createElement("button"), "archive.password.cancel");
  h.type = "button";
  const c = t.text(e.createElement("button"), "archive.password.confirm");
  c.type = "submit", d.append(h, c), o.append(n, i, l, d), r.append(o);
  let m, p = null, g = "encrypted";
  const f = (v = null) => {
    const y = m;
    m = void 0, i.value = "", r.hidden = !0, p?.isConnected && p.focus({ preventScroll: !0 }), p = null, y?.(v);
  };
  return o.addEventListener("submit", (v) => {
    v.preventDefault(), f(i.value);
  }), h.addEventListener("click", () => f()), r.addEventListener("keydown", (v) => {
    v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), f()), v.key === "Tab" && (v.shiftKey && v.target === i ? (v.preventDefault(), c.focus()) : !v.shiftKey && v.target === c && (v.preventDefault(), i.focus()));
  }), {
    element: r,
    request(v) {
      g = v;
      const y = e.activeElement;
      return p = y && "focus" in y ? y : null, t.bind(l, (C) => {
        C.textContent = g === "invalid-password" ? t("spreadsheet.password.invalid") : g === "read-failed" ? t("spreadsheet.password.decryptFailed") : "";
      }), r.hidden = !1, i.focus({ preventScroll: !0 }), new Promise((C) => {
        m = C;
      });
    },
    close: f
  };
}
const Nl = 4096, En = (e, t) => {
  const r = Math.max(2, Math.floor(t));
  if (e.length <= r)
    return e.map((l, d) => d);
  if (r < 4)
    return [0, e.length - 1];
  const o = Math.max(1, Math.floor((r - 2) / 2)), n = (e.length - 2) / o, i = [0];
  for (let l = 0; l < o; l += 1) {
    const d = Math.max(1, Math.floor(1 + l * n)), h = Math.min(e.length - 1, Math.ceil(1 + (l + 1) * n));
    let c = -1, m = -1;
    for (let p = d; p < h; p += 1)
      Number.isFinite(e[p]) && ((c < 0 || e[p] < e[c]) && (c = p), (m < 0 || e[p] > e[m]) && (m = p));
    c < 0 || (c <= m ? i.push(c, m) : i.push(m, c));
  }
  return i.push(e.length - 1), Array.from(new Set(i));
}, Ps = (e, t, r = []) => {
  const o = Math.max(2, Number.isFinite(t) ? Math.floor(t) : 2);
  if (e.length <= o)
    return Array.from({ length: e.length }, (c, m) => m);
  if (!e.some((c) => !Number.isFinite(c)))
    return En(e, o);
  const i = new Set(r), l = (c) => !Number.isFinite(e[c]) && !i.has(c);
  if (o === 2) {
    const c = e.findIndex((m, p) => l(p));
    return c > 0 && c < e.length - 1 ? [0, c] : [0, e.length - 1];
  }
  const d = En(e, Math.max(2, Math.floor((o + 1) / 2))), h = [d[0]];
  for (let c = 1; c < d.length; c++) {
    const m = d[c - 1], p = d[c];
    if (!l(m) && !l(p)) {
      let g = -1;
      for (let f = m + 1; f < p; f++) {
        if (l(f)) {
          g = f;
          break;
        }
        g < 0 && !Number.isFinite(e[f]) && (g = f);
      }
      g >= 0 && h.push(g);
    }
    h.push(p);
  }
  return h;
}, Bs = "http://www.w3.org/2000/svg", Tt = ["#4472c4", "#ed7d31", "#70ad47", "#ffc000", "#5b9bd5", "#a5a5a5"], io = 8, Vs = 2, he = (e, t, r = {}) => {
  const o = e.createElementNS(Bs, t);
  return Object.entries(r).forEach(([n, i]) => o.setAttribute(n, `${i}`)), o;
}, nt = (e, t, r, o, n = {}) => {
  const i = he(e, "text", {
    x: r,
    y: o,
    "text-anchor": n.anchor || "start",
    "font-family": "Aptos, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
    "font-size": n.size || 11,
    "font-weight": n.weight || "400",
    fill: n.fill || "#5f6368"
  });
  return n.rotate && i.setAttribute("transform", `rotate(${n.rotate} ${r} ${o})`), i.textContent = t, i;
}, Lt = (e, t, r) => {
  const o = Math.min(e.width / 640, e.height / 360);
  return t !== void 0 && Number.isFinite(t) && t > 0 && Number.isFinite(o) && o > 0 ? t / o : r;
}, or = (e, t) => e.color || Tt[t % Tt.length], ni = (e) => Math.min(8, Math.max(0.5, e.lineWidth || 2.5)), ii = (e) => {
  switch (e.lineDash) {
    case "dash":
    case "sysDash":
      return "8 4";
    case "dashDot":
    case "sysDashDot":
      return "8 4 2 4";
    case "dot":
    case "sysDot":
      return "2 3";
    case "lgDash":
      return "12 5";
    case "lgDashDot":
      return "12 5 2 5";
    case "lgDashDotDot":
      return "12 5 2 5 2 5";
    default:
      return;
  }
}, ai = (e, t) => {
  var r;
  return t.lineVisible === !1 ? !1 : (t.type || e.type) !== "scatter" || ((r = e.scatterStyle) === null || r === void 0 ? void 0 : r.toLowerCase()) !== "marker";
}, si = (e, t) => {
  if (t.marker)
    return t.marker.symbol.toLowerCase() !== "none";
  if ((t.type || e.type) !== "scatter")
    return !1;
  const r = (e.scatterStyle || "lineMarker").toLowerCase();
  return r === "marker" || r.endsWith("marker");
}, js = (e, t, r = 28) => {
  const o = Math.max(2, Math.floor(t / r));
  return e <= o ? Array.from({ length: e }, (n, i) => i) : Array.from(new Set(Array.from({ length: o }, (n, i) => Math.round(i * (e - 1) / (o - 1)))));
}, li = (e, t, r, o, n, i) => {
  var l, d;
  const h = ((l = r.marker) === null || l === void 0 ? void 0 : l.symbol.toLowerCase()) || "circle", c = Math.min(10, Math.max(1.5, (((d = r.marker) === null || d === void 0 ? void 0 : d.size) || 5) * 4 / 6)), m = {
    class: "excel-chart-marker",
    "data-marker-symbol": h
  };
  switch (h) {
    case "square":
      t.appendChild(he(e, "rect", {
        ...m,
        x: n - c,
        y: i - c,
        width: c * 2,
        height: c * 2,
        fill: o
      }));
      break;
    case "diamond":
      t.appendChild(he(e, "polygon", {
        ...m,
        points: `${n},${i - c} ${n + c},${i} ${n},${i + c} ${n - c},${i}`,
        fill: o
      }));
      break;
    case "triangle":
      t.appendChild(he(e, "polygon", {
        ...m,
        points: `${n},${i - c} ${n + c},${i + c} ${n - c},${i + c}`,
        fill: o
      }));
      break;
    case "dash":
      t.appendChild(he(e, "line", {
        ...m,
        x1: n - c,
        y1: i,
        x2: n + c,
        y2: i,
        stroke: o,
        "stroke-width": 2
      }));
      break;
    case "plus":
      t.appendChild(he(e, "path", {
        ...m,
        d: `M${n - c},${i} L${n + c},${i} M${n},${i - c} L${n},${i + c}`,
        fill: "none",
        stroke: o,
        "stroke-width": 1.5
      }));
      break;
    case "x":
      t.appendChild(he(e, "path", {
        ...m,
        d: `M${n - c},${i - c} L${n + c},${i + c} M${n + c},${i - c} L${n - c},${i + c}`,
        fill: "none",
        stroke: o,
        "stroke-width": 1.5
      }));
      break;
    default:
      t.appendChild(he(e, "circle", {
        ...m,
        cx: n,
        cy: i,
        r: h === "dot" ? Math.max(1, c / 2) : c,
        fill: o
      }));
      break;
  }
}, di = (e) => {
  const t = e.categoryAxisId ? e.series.filter((i) => i.categoryAxisId === e.categoryAxisId) : [], o = (t.some((i) => i.categories.length) ? t : e.series).reduce((i, l) => l.categories.length > i.length ? l.categories : i, []), n = e.series.reduce((i, l) => Math.max(i, l.values.length), 0);
  return o.length ? o : Array.from({ length: n }, (i, l) => `${l + 1}`);
}, nr = (e) => {
  let t = 0, r = 0;
  return e.forEach((o) => {
    o.values.forEach((n) => {
      Number.isFinite(n) && (t = Math.min(t, n), r = Math.max(r, n));
    });
  }), t === r ? { min: 0, max: Math.max(1, r), span: Math.max(1, r) } : { min: t, max: r, span: r - t };
}, Xs = (e, t = !1) => {
  const r = !!e.title, o = !!e.legendPosition, n = e.legendPosition === "right", i = e.legendPosition === "top", l = Math.ceil(Math.min(e.series.length, io) / 4), d = (r ? 48 : 24) + (i ? l * 20 : 0), h = o && !n && !i ? 302 : 326, c = e.valueAxisTitle ? 76 : 58, m = (n ? 492 : 612) - (t ? 42 : 0);
  return {
    left: c,
    top: d,
    width: m - c,
    height: h - d,
    bottom: h
  };
}, Hr = (e, t, r, o, n = 10, i) => {
  const l = i?.position === "right", d = l ? r.left + r.width : r.left;
  l && t.appendChild(he(e, "line", {
    x1: d,
    x2: d,
    y1: r.top,
    y2: r.bottom,
    stroke: "#9ca3af"
  }));
  const h = 5;
  for (let c = 0; c <= h; c += 1) {
    const m = c / h, p = r.bottom - m * r.height, g = o.min + m * o.span;
    if (l || t.appendChild(he(e, "line", {
      x1: r.left,
      y1: p,
      x2: r.left + r.width,
      y2: p,
      stroke: c === 0 ? "#9ca3af" : "#e5e7eb",
      "stroke-width": 1
    })), !i?.hidden) {
      const f = nt(e, Number.isInteger(g) ? `${g}` : g.toFixed(1), d + (l ? 8 : -8), p + n / 3, {
        anchor: l ? "start" : "end",
        size: n
      });
      i && (f.classList.add("excel-chart-value-label"), f.dataset.axisId = i.id, f.dataset.axisSide = i.position), t.appendChild(f);
    }
  }
}, fo = (e, t, r, o, n = !1, i) => {
  const l = di(r);
  if (!l.length)
    return;
  const d = r.series.find((f) => f.categories === l), h = Math.max(...r.series.map((f) => f.sourcePointCount || Math.max(f.values.length, f.categories.length)), l.length), c = o.width / (i || l.length), m = l.flatMap((f, v) => f ? [v] : []), p = Lt(r, r.categoryAxisFontSize, 10), g = r.categoryAxisDate ? l.reduce((f, v) => Math.max(f, v.length * p * (/[^\x00-\x7f]/.test(v) ? 0.8 : 0.55) + 8), 28) : 28;
  js(m.length, o.width, g).forEach((f) => {
    var v, y;
    const C = m[f], $ = l[C], V = l.length > 8 ? 8 : 14, W = !r.categoryAxisDate && $.length > V ? `${$.slice(0, V - 1)}…` : $, S = (y = (v = d?.sourcePointIndexes) === null || v === void 0 ? void 0 : v[C]) !== null && y !== void 0 ? y : C, F = n && l.length > 1 ? o.left + S / Math.max(h - 1, 1) * o.width : o.left + ((i ? S : C) + 0.5) * c, Y = nt(e, W, F, o.bottom + 17, {
      anchor: "middle",
      size: p
    });
    Y.classList.add("excel-chart-category-label"), Y.dataset.categoryIndex = `${S}`, t.appendChild(Y);
  });
}, ci = (e, t, r, o, n, i) => {
  const l = r.width / n, d = l * 0.76 / Math.max(o.length, 1);
  o.forEach(({ series: h, index: c }, m) => {
    const p = i(h), g = r.bottom - (0 - p.min) / p.span * r.height;
    h.values.forEach((f, v) => {
      if (!Number.isFinite(f))
        return;
      const y = r.bottom - (f - p.min) / p.span * r.height, C = r.left + v * l + l * 0.12 + m * d, $ = Math.min(g, y), V = he(e, "rect", {
        x: C,
        y: $,
        width: Math.max(1, d - 2),
        height: Math.max(1, Math.abs(g - y)),
        fill: or(h, c),
        rx: 1
      }), W = he(e, "title");
      W.textContent = `${h.name}: ${f}`, V.appendChild(W), t.appendChild(V);
    });
  });
}, Us = (e, t, r, o) => {
  const n = nr(r.series), i = r.series.reduce((l, d) => Math.max(l, d.values.length, d.categories.length), 1);
  Hr(e, t, o, n, Lt(r, r.valueAxisFontSize, 10)), ci(e, t, o, r.series.map((l, d) => ({ series: l, index: d })), i, () => n), fo(e, t, r, o);
}, Gs = (e, t, r, o) => {
  const n = nr(r.series), i = di(r), l = Math.max(i.length, r.series.reduce((p, g) => Math.max(p, g.values.length), 0), 1), d = o.height / l, h = Math.max(r.series.length, 1), c = d * 0.76 / h, m = o.left + (0 - n.min) / n.span * o.width;
  for (let p = 0; p <= 5; p += 1) {
    const g = p / 5, f = o.left + g * o.width;
    t.appendChild(he(e, "line", {
      x1: f,
      y1: o.top,
      x2: f,
      y2: o.bottom,
      stroke: "#e5e7eb",
      "stroke-width": 1
    }));
  }
  r.series.forEach((p, g) => {
    p.values.forEach((f, v) => {
      if (!Number.isFinite(f))
        return;
      const y = o.left + (f - n.min) / n.span * o.width, C = o.top + v * d + d * 0.12 + g * c;
      t.appendChild(he(e, "rect", {
        x: Math.min(m, y),
        y: C,
        width: Math.max(1, Math.abs(y - m)),
        height: Math.max(1, c - 2),
        fill: or(p, g),
        rx: 1
      }));
    });
  }), i.forEach((p, g) => {
    t.appendChild(nt(e, p, o.left - 8, o.top + (g + 0.5) * d + 4, {
      anchor: "end",
      size: Lt(r, r.categoryAxisFontSize, 10)
    }));
  });
}, hi = (e, t, r, o, n, i, l, d = !1) => {
  var h, c;
  const { series: m, index: p } = n, g = Ps(m.values, Math.max(64, Math.floor(o.width * Vs)), m.spanBlankIndexes), f = new Set(m.spanBlankIndexes || []), v = [];
  let y = [];
  for (const F of g) {
    const Y = m.values[F];
    if (!Number.isFinite(Y)) {
      if (f.has(F))
        continue;
      y.length && v.push(y), y = [];
      continue;
    }
    const A = (c = (h = m.sourcePointIndexes) === null || h === void 0 ? void 0 : h[F]) !== null && c !== void 0 ? c : F;
    y.push({
      x: l(A),
      y: o.bottom - (Y - i.min) / i.span * o.height
    });
  }
  y.length && v.push(y);
  const C = v.flat();
  if (!C.length)
    return;
  const $ = (F) => F.map((Y, A) => `${A ? "L" : "M"}${Y.x},${Y.y}`).join(" "), V = v.map($).join(" ");
  if (d) {
    const F = o.bottom - (0 - i.min) / i.span * o.height;
    for (const Y of v)
      Y.length < 2 || t.appendChild(he(e, "path", {
        class: "excel-chart-area",
        d: `${$(Y)} L${Y[Y.length - 1].x},${F} L${Y[0].x},${F} Z`,
        fill: or(m, p),
        opacity: 0.2
      }));
  }
  const W = or(m, p), S = ii(m);
  ai(r, m) && t.appendChild(he(e, "path", {
    class: "excel-chart-series-line",
    ...m.valueAxisId ? { "data-axis-id": m.valueAxisId } : {},
    "data-source-point-count": m.sourcePointCount || m.values.length,
    "data-transferred-point-count": m.values.length,
    "data-rendered-point-count": C.length,
    d: V,
    fill: "none",
    stroke: W,
    "stroke-width": ni(m),
    ...S ? { "stroke-dasharray": S } : {},
    "stroke-linejoin": "round",
    "stroke-linecap": "round"
  })), si(r, m) && C.forEach((F) => li(e, t, m, W, F.x, F.y));
}, Cn = (e, t, r, o, n) => {
  const i = nr(r.series), l = r.series.reduce((h, c) => Math.max(h, c.sourcePointCount || c.values.length), 1), d = (h) => o.left + o.width * (l > 1 ? h / (l - 1) : 0.5);
  Hr(e, t, o, i, Lt(r, r.valueAxisFontSize, 10)), r.series.forEach((h, c) => hi(e, t, r, o, { series: h, index: c }, i, d, n)), fo(e, t, r, o, !0);
}, Ys = (e, t, r, o) => {
  var n, i;
  const l = /* @__PURE__ */ new Map(), d = r.series.map((v, y) => {
    const C = l.get(v.valueAxisId);
    return C ? C.push(v) : l.set(v.valueAxisId, [v]), { series: v, index: y };
  }), h = new Map([...l].map(([v, y]) => [v, nr(y)])), c = nr(r.series), m = (v) => h.get(v.valueAxisId) || c, p = (n = r.valueAxes) === null || n === void 0 ? void 0 : n.find((v) => v.position === "left"), g = (i = r.valueAxes) === null || i === void 0 ? void 0 : i.find((v) => v.position === "right" && !v.hidden);
  Hr(e, t, o, h.get(p?.id) || c, Lt(r, p?.fontSize || r.valueAxisFontSize, 10), p), g && (Hr(e, t, o, h.get(g.id) || c, Lt(r, g.fontSize, 10), g), g.title && t.appendChild(nt(e, g.title, o.left + o.width + 62, o.top + o.height / 2, { anchor: "middle", size: 11, rotate: 90 })));
  const f = r.series.reduce((v, y) => Math.max(v, y.sourcePointCount || y.values.length, y.categories.length), 1);
  ci(e, t, o, d.filter(({ series: v }) => v.type === "bar"), f, m);
  for (const v of d)
    v.series.type === "line" && hi(e, t, r, o, v, m(v.series), (y) => o.left + (y + 0.5) * o.width / f);
  fo(e, t, r, o, !1, f);
}, ot = (e, t, r, o) => {
  const n = (o - 90) * Math.PI / 180;
  return {
    x: e + r * Math.cos(n),
    y: t + r * Math.sin(n)
  };
}, qs = (e, t, r, o, n, i) => {
  if (i - n >= 360 - 1e-7) {
    const p = ot(e, t, r, n), g = ot(e, t, r, n + 180), f = `M${p.x},${p.y} A${r},${r} 0 1,0 ${g.x},${g.y} A${r},${r} 0 1,0 ${p.x},${p.y} Z`;
    if (!o)
      return f;
    const v = ot(e, t, o, n), y = ot(e, t, o, n + 180);
    return `${f} M${v.x},${v.y} A${o},${o} 0 1,1 ${y.x},${y.y} A${o},${o} 0 1,1 ${v.x},${v.y} Z`;
  }
  const l = ot(e, t, r, i), d = ot(e, t, r, n), h = i - n > 180 ? 1 : 0;
  if (!o)
    return `M${e},${t} L${l.x},${l.y} A${r},${r} 0 ${h},0 ${d.x},${d.y} Z`;
  const c = ot(e, t, o, n), m = ot(e, t, o, i);
  return `M${l.x},${l.y} A${r},${r} 0 ${h},0 ${d.x},${d.y} L${c.x},${c.y} A${o},${o} 0 ${h},1 ${m.x},${m.y} Z`;
}, Sn = (e, t, r, o) => {
  const n = r.series[0], i = n?.values || [], l = n?.categories || [], d = i.reduce((f, v) => Number.isFinite(v) ? Math.max(f, v) : f, 0) || 1, h = i.reduce((f, v) => f + (Number.isFinite(v) ? Math.max(0, v) / d : 0), 0) || 1, c = r.legendPosition === "right" ? 260 : 320, m = r.title ? 180 : 170, p = 120;
  let g = 0;
  i.forEach((f, v) => {
    if (!Number.isFinite(f) || f <= 0)
      return;
    const y = g + f / d / h * 360, C = Tt[v % Tt.length], $ = he(e, "path", {
      d: qs(c, m, p, o ? 62 : 0, g, y),
      fill: C,
      stroke: "#ffffff",
      "stroke-width": 1.5
    }), V = he(e, "title");
    V.textContent = `${l[v] || v + 1}: ${f}`, $.appendChild(V), t.appendChild($), g = y;
  });
}, Ks = (e, t, r) => {
  if (!r.legendPosition)
    return;
  const o = r.legendPosition === "right", n = r.legendPosition === "top", i = r.type === "pie" || r.type === "doughnut" ? r.series[0] : void 0;
  (r.type === "pie" || r.type === "doughnut" ? (i?.values || []).slice(0, io).map((d, h) => ({
    ...i,
    name: i.categories[h] || `${h + 1}`,
    color: Tt[h % Tt.length]
  })) : r.series).slice(0, io).forEach((d, h) => {
    const c = o ? 510 : 76 + h % 4 * 136, m = o ? 72 + h * 28 : n ? (r.title ? 48 : 24) + Math.floor(h / 4) * 20 : 342 - Math.floor(h / 4) * 20, p = or(d, h), g = d.type || r.type;
    if (g === "line" || g === "scatter" || g === "radar") {
      if (ai(r, d)) {
        const y = ii(d);
        t.appendChild(he(e, "line", {
          x1: c,
          y1: m - 5,
          x2: c + 12,
          y2: m - 5,
          stroke: p,
          "stroke-width": ni(d),
          ...y ? { "stroke-dasharray": y } : {}
        }));
      }
      si(r, d) && li(e, t, d, p, c + 6, m - 5);
    } else
      t.appendChild(he(e, "rect", {
        x: c,
        y: m - 10,
        width: 10,
        height: 10,
        fill: p
      }));
    const v = d.name.length > 16 ? `${d.name.slice(0, 15)}…` : d.name;
    t.appendChild(nt(e, v, c + 18, m, { size: 10 }));
  });
}, Zs = (e, t) => {
  var r;
  const o = e.createElement("div");
  o.className = "excel-chart", o.dataset.chartId = t.id, o.dataset.chartType = t.type, o.dataset.seriesNames = JSON.stringify(t.series.map((d) => d.name)), o.dataset.seriesMarkers = JSON.stringify(t.series.map((d) => {
    var h;
    return ((h = d.marker) === null || h === void 0 ? void 0 : h.symbol) || null;
  })), o.setAttribute("role", "img"), o.setAttribute("aria-label", t.title || t.id || "Spreadsheet chart");
  const n = he(e, "svg", {
    viewBox: "0 0 640 360",
    preserveAspectRatio: "xMidYMid meet",
    focusable: "false",
    "aria-hidden": "true"
  });
  n.appendChild(he(e, "rect", {
    x: 0.5,
    y: 0.5,
    width: 639,
    height: 359,
    fill: "#ffffff",
    stroke: "#d1d5db"
  })), t.title && n.appendChild(nt(e, t.title, 320, 28, {
    anchor: "middle",
    size: 16,
    weight: "600",
    fill: "#1f2937"
  }));
  const i = (r = t.valueAxes) === null || r === void 0 ? void 0 : r.find((d) => d.position === "right" && !d.hidden), l = Xs(t, !!i);
  if (t.series.some((d) => d.type === "bar") && t.series.some((d) => d.type === "line"))
    Ys(e, n, t, l);
  else
    switch (t.type) {
      case "pie":
        Sn(e, n, t, !1);
        break;
      case "doughnut":
        Sn(e, n, t, !0);
        break;
      case "line":
      case "scatter":
      case "radar":
        Cn(e, n, t, l, !1);
        break;
      case "area":
        Cn(e, n, t, l, !0);
        break;
      default:
        t.barDirection === "bar" ? Gs(e, n, t, l) : Us(e, n, t, l);
        break;
    }
  return t.categoryAxisTitle && t.type !== "pie" && t.type !== "doughnut" && n.appendChild(nt(e, t.categoryAxisTitle, l.left + l.width / 2, 324, {
    anchor: "middle",
    size: 11,
    fill: "#374151"
  })), t.valueAxisTitle && t.type !== "pie" && t.type !== "doughnut" && n.appendChild(nt(e, t.valueAxisTitle, 18, l.top + l.height / 2, {
    anchor: "middle",
    size: 11,
    fill: "#374151",
    rotate: -90
  })), Ks(e, n, t), o.appendChild(n), o;
}, Mn = 32 * 1024 * 1024, An = 16384, Js = 24e6, Qs = (e) => {
  const t = /^data:([^;,]*);base64,([\s\S]*)$/i.exec(e);
  if (t)
    return { mime: t[1].toLowerCase(), payload: t[2] };
}, el = (e, t) => {
  try {
    return t(e.slice(0, 12));
  } catch {
    return "";
  }
}, tl = (e) => e.length >= 4 && (e.charCodeAt(0) === 73 && e.charCodeAt(1) === 73 && e.charCodeAt(2) === 42 && e.charCodeAt(3) === 0 || e.charCodeAt(0) === 77 && e.charCodeAt(1) === 77 && e.charCodeAt(2) === 0 && e.charCodeAt(3) === 42), rl = (e, t) => {
  if (Math.floor(e.length * 3 / 4) > Mn)
    throw new Error("TIFF source exceeds the embedded-image safety limit.");
  const o = t(e);
  if (o.length > Mn)
    throw new Error("TIFF source exceeds the embedded-image safety limit.");
  const n = new Uint8Array(o.length);
  for (let i = 0; i < o.length; i += 1)
    n[i] = o.charCodeAt(i);
  return n;
}, Sr = (e, t, r) => {
  const o = e[t], n = Array.isArray(o) ? o[0] : o, i = Number(n ?? e[r]);
  return Number.isFinite(i) ? i : 0;
}, kn = (e, t) => {
  if (!Number.isInteger(e) || !Number.isInteger(t) || e <= 0 || t <= 0 || e > An || t > An || e * t > Js)
    throw new Error("TIFF dimensions exceed the embedded-image safety limit.");
}, ol = async () => {
  const e = await import("./UTIF-DLCfaNVD.js").then((t) => t.U);
  return e.default || e;
}, nl = (e) => {
  const t = e.defaultView, r = t?.atob.bind(t) || globalThis.atob.bind(globalThis), o = t?.URL || URL, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let l = !1;
  const d = async (h, c) => {
    const m = rl(c, r), p = m.buffer.slice(m.byteOffset, m.byteOffset + m.byteLength), g = await ol(), f = g.decode(p)[0];
    if (!f)
      throw new Error("TIFF image does not contain a decodable page.");
    const v = Sr(f, "t256", "width"), y = Sr(f, "t257", "height");
    kn(v, y), g.decodeImage(p, f);
    const C = Sr(f, "t256", "width"), $ = Sr(f, "t257", "height");
    kn(C, $);
    const V = g.toRGBA8(f);
    if (V.byteLength !== C * $ * 4)
      throw new Error("TIFF decoder returned an unexpected pixel buffer.");
    const W = e.createElement("canvas");
    W.width = C, W.height = $;
    const S = W.getContext("2d");
    if (!S)
      throw new Error("Canvas 2D is unavailable for TIFF conversion.");
    const F = S.createImageData(C, $);
    F.data.set(V), S.putImageData(F, 0, 0);
    const Y = await new Promise((re) => W.toBlob(re, "image/png"));
    if (!Y)
      throw new Error("Unable to encode the TIFF preview as PNG.");
    const A = o.createObjectURL(Y);
    return l ? (o.revokeObjectURL(A), h) : (i.add(A), A);
  };
  return {
    resolve(h) {
      const c = Qs(h.src);
      if (!c)
        return Promise.resolve(h.src);
      const m = /image\/(?:tif|tiff)/i.test(h.contentType || c.mime), p = tl(el(c.payload, r));
      if (!m && !p)
        return Promise.resolve(h.src);
      let g = n.get(h.src);
      return g || (g = d(h.src, c.payload).catch(() => h.src), n.set(h.src, g)), g;
    },
    dispose() {
      l = !0, i.forEach((h) => o.revokeObjectURL(h)), i.clear(), n.clear();
    }
  };
}, il = /* @__PURE__ */ new Set(["xlsx", "xltx", "xlsm", "xltm", "xlsb", "xls", "xlt", "xla", "xlam", "csv", "tsv", "ods", "fods", "numbers", "et", "ett", "dbf"]), al = (e, t = "") => e !== !1 && il.has(t.toLowerCase().replace(/^\./, "")), sl = (e) => {
  let t = e + 1, r = "";
  for (; t > 0; )
    t -= 1, r = String.fromCharCode(65 + t % 26) + r, t = Math.floor(t / 26);
  return r;
};
class ll {
  constructor() {
    this.rows = [], this.columns = [];
  }
  build(t, r, o, n) {
    const i = (g) => Math.max(1, Math.round(g * n)), l = i(ft(t.defaults.rowHeight, t.defaults.rowHeight)), d = Math.max(1, Math.ceil(t.defaults.colWidth));
    let h = i(At) + t.totalRows * l;
    t.rowHeightCache.forEach((g, f) => {
      f < t.totalRows && (h += Math.max(0.1, Math.round(g * n)) - l);
    });
    const c = $r(t.columns, n).reduce((g, f) => g + (f.hide ? 0 : Number(f.width) || 0), 0), m = Math.min(Math.max(0, 1048576 - t.totalRows), Math.max(0, Math.ceil((o - h) / l))), p = Math.min(Math.max(0, 16384 - t.totalCols), Math.max(0, Math.ceil((r - c) / i(d))));
    (this.sourceRows !== t.rows || this.rows.length !== t.rows.length + m) && (this.sourceRows = t.rows, this.rows = m ? t.rows.concat(Array.from({ length: m }, (g, f) => ({
      [lo]: `viewport-${t.totalRows + f}`,
      [ir]: Ke.Loaded
    }))) : t.rows), (this.sourceColumns !== t.columns || this.columns.length !== t.columns.length + p) && (this.sourceColumns = t.columns, this.columns = p ? t.columns.concat(Array.from({ length: p }, (g, f) => ({
      key: Ze(t.totalCols + f),
      title: sl(t.totalCols + f),
      width: d,
      minWidth: d,
      maxWidth: d,
      widthFillDisable: !0,
      headerAlign: "center",
      headerVerticalAlign: "middle",
      align: "left",
      verticalAlign: "middle"
    }))) : t.columns);
    for (let g = t.totalRows; g < this.rows.length; g += 1)
      this.rows[g]._height = l;
    return { rows: this.rows, columns: this.columns };
  }
}
function Rn(e, t, r) {
  if (!(e.drawY >= t && e.drawY + e.visibleHeight <= r))
    for (const o of ["isInside", "isInsideVisible"]) {
      const n = e[o].bind(e);
      e[o] = (i, l) => l >= t && l < r && n(i, l);
    }
}
function ui(e, t, r) {
  if (e <= 0 || t <= 0)
    return 0;
  const o = e - Math.min(24, e / 4);
  let n = 0, i = t;
  for (; n < i; ) {
    const l = Math.ceil((n + i) / 2);
    r(l - 1) <= o ? n = l : i = l - 1;
  }
  return n;
}
function dl(e, t) {
  const { body: r, ctx: o, overlayer: n } = e, i = { count: 0, height: 0 };
  if (!r || typeof r.update != "function" || typeof r.draw != "function")
    return i;
  const l = r.update.bind(r), d = r.draw.bind(r);
  let h = [], c = [];
  if (typeof n?.getBody == "function") {
    const m = n.getBody.bind(n);
    n.getBody = () => {
      const p = m();
      return i.height && (p.views = p.views.flatMap((g) => {
        const f = [], v = [];
        for (const C of g.cells)
          (C.cellType === "body" && C.rowIndex < i.count ? f : v).push(C);
        const y = `${i.height - Number.parseFloat(g.style.top)}px`;
        return [
          { ...g, cells: v, style: { ...g.style, clipPath: `inset(${y} 0 0)` } },
          { ...g, cells: f, style: { ...g.style, clipPath: `inset(0 0 calc(100% - ${y}))` } }
        ].filter((C) => C.cells.length);
      })), p;
    };
  }
  return r.update = () => {
    l(), i.count = 0, i.height = 0, h = [], c = [];
    const m = Math.min(t(), o.body.data.length), p = r.renderRows[0];
    if (!m || !p || o.body.visibleHeight <= 0)
      return;
    const g = o.database, f = ui(o.body.visibleHeight, m, (C) => g.getPositionForRowIndex(C).bottom);
    if (!f)
      return;
    i.count = f, i.height = g.getPositionForRowIndex(f - 1).bottom;
    const v = o.body.y + i.height, y = o.body.y + o.body.visibleHeight;
    c = r.renderRows.filter((C) => C.rowIndex >= f);
    for (let C = 0; C < f; C += 1) {
      const { top: $, height: V } = g.getPositionForRowIndex(C);
      if (V <= 0.1)
        continue;
      const W = Reflect.construct(p.constructor, [
        o,
        C,
        0,
        o.body.y + $ + o.scrollY,
        o.header.width,
        V,
        o.body.data[C]
      ]);
      W.cells.forEach((S) => Rn(S, o.body.y, v)), h.push(W);
    }
    for (const C of c)
      C.cells.forEach(($) => Rn($, v, y));
    r.renderRows = [...h, ...c], o.body.renderRows = r.renderRows;
  }, r.draw = () => {
    if (!i.height) {
      d();
      return;
    }
    const m = o.canvasElement.getContext("2d");
    if (!m)
      return;
    const p = r.renderRows, g = o.body.y;
    try {
      for (const [f, v, y] of [
        [c, g + i.height, o.body.visibleHeight - i.height],
        [h, g, i.height]
      ]) {
        r.renderRows = f, m.save();
        try {
          m.beginPath(), m.rect(0, v, o.body.visibleWidth, y), m.clip(), d();
        } finally {
          m.restore();
        }
      }
    } finally {
      r.renderRows = p;
    }
  }, i;
}
function cl(e, t, r, o, n) {
  if (!o && !n) {
    const d = t.left - r.scrollX, h = t.top - r.scrollY, c = 240;
    return d + t.width >= -c && d <= r.width + c && h + t.height >= -c && h <= r.height + c ? [{ drawing: e, ...t, left: d, top: h }] : [];
  }
  const i = o > 0 ? [[0, o, 0], [o, r.width, r.scrollX]] : [[0, r.width, r.scrollX]], l = n > 0 ? [[0, n, 0], [n, r.height, r.scrollY]] : [[0, r.height, r.scrollY]];
  return i.flatMap(([d, h, c]) => l.flatMap(([m, p, g]) => {
    const f = t.left - c, v = t.top - g, y = {
      left: Math.max(f, d),
      top: Math.max(v, m),
      right: Math.min(f + t.width, h),
      bottom: Math.min(v + t.height, p)
    };
    return y.right > y.left && y.bottom > y.top ? [{ drawing: e, ...t, left: f, top: v, clip: y }] : [];
  }));
}
function Tn(e) {
  const { left: t, top: r, width: o, height: n, clip: i } = e;
  return {
    left: `${t}px`,
    top: `${r}px`,
    width: `${o}px`,
    height: `${n}px`,
    clipPath: i ? `inset(${i.top - r}px ${t + o - i.right}px ${r + n - i.bottom}px ${i.left - t}px)` : ""
  };
}
function Ln(e, t, r) {
  var o, n, i, l;
  const { left: d, top: h, width: c, height: m, clip: p } = e;
  return t >= ((o = p?.left) !== null && o !== void 0 ? o : d) && t <= ((n = p?.right) !== null && n !== void 0 ? n : d + c) && r >= ((i = p?.top) !== null && i !== void 0 ? i : h) && r <= ((l = p?.bottom) !== null && l !== void 0 ? l : h + m);
}
const Hn = 18, hl = 1 * 1024 * 1024, ul = [
  ".e-virt-table-container",
  ".e-virt-table-overlayer",
  ".e-virt-table-editor",
  ".e-virt-table-context-menu"
], Mt = ".excel-wrapper[data-file-viewer-spreadsheet-root]", Fn = "file-viewer-e-virt-table-rotate", fi = (e) => {
  const t = e.isTarget.bind(e);
  e.isTarget = (r) => t(r) ? !0 : (typeof r.composedPath == "function" ? r.composedPath() : []).includes(e.containerElement);
}, fl = `
.excel-wrapper{position:relative;width:100%;height:100%;display:flex;flex-direction:column;background:var(--file-viewer-render-surface-background,#fff);color:#172033;font-family:Aptos,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif}
.excel-wrapper *{box-sizing:border-box}
.excel-wrapper .table-wrapper{position:relative;width:100%;flex:1;min-height:0;background:#fff;overflow:hidden}
.excel-wrapper .table-host{position:absolute;inset:0}
.excel-wrapper .table-target{width:100%;height:100%}
.excel-wrapper .table-host .e-virt-table-container,.excel-wrapper .table-host .e-virt-table-stage{width:100%!important}
.excel-wrapper .table-host .e-virt-table-container{height:100%!important}
.excel-wrapper .table-host .e-virt-table-stage{overflow:hidden}
.excel-wrapper .sheet-loading{position:absolute;right:18px;bottom:18px;z-index:20;display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:14px;background:rgba(33,163,102,.1);border:1px solid rgba(33,163,102,.2);box-shadow:0 8px 20px rgba(33,163,102,.12);color:#1a7f50;font-size:12px;font-weight:700;pointer-events:none}
.excel-wrapper .sheet-loading-dot{width:8px;height:8px;flex-shrink:0;border-radius:999px;background:#21a366;box-shadow:0 0 0 6px rgba(33,163,102,.12);animation:file-viewer-spreadsheet-loading-pulse 1.2s ease-in-out infinite}
.excel-wrapper .sheet-loading-summary{color:#5f6368}
.excel-wrapper .excel-image-viewport{position:absolute;z-index:35;overflow:hidden;pointer-events:none}
.excel-wrapper .excel-image-layer{position:absolute;inset:0 auto auto 0;width:0;height:0;transform-origin:0 0;will-change:transform}
.excel-wrapper .excel-image{position:absolute;display:block;max-width:none;height:auto;object-fit:contain;user-select:none}
.excel-wrapper .excel-chart{position:absolute;display:block;max-width:none;overflow:hidden;background:#fff;box-shadow:0 1px 3px rgba(15,23,42,.08);user-select:none}
.excel-wrapper .excel-chart svg{display:block;width:100%;height:100%;overflow:visible}
.excel-wrapper .excel-image-lightbox{position:absolute;inset:0;z-index:1200;display:flex;align-items:center;justify-content:center;padding:clamp(16px,4vw,48px);background:rgba(15,23,42,.9);box-sizing:border-box;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .18s ease,visibility 0s linear .18s}
.excel-wrapper .excel-image-lightbox[data-open='true']{opacity:1;visibility:visible;pointer-events:auto;transition-delay:0s}
.excel-wrapper .excel-image-lightbox img{display:block;max-width:100%;max-height:100%;object-fit:contain;background:#fff;box-shadow:0 30px 80px rgba(0,0,0,.4);transform:scale(.985);transition:transform .18s ease;user-select:none}
.excel-wrapper .excel-image-lightbox[data-open='true'] img{transform:scale(1)}
.excel-wrapper .excel-image-lightbox button{position:absolute;top:16px;right:16px;display:grid;width:40px;height:40px;place-items:center;padding:0;border:1px solid rgba(255,255,255,.7);border-radius:999px;background:rgba(255,255,255,.96);color:#172033;font:400 27px/1 Arial,sans-serif;cursor:pointer;box-shadow:0 12px 28px rgba(0,0,0,.24);transition:background-color .14s ease,transform .14s ease}
.excel-wrapper .excel-image-lightbox button:hover{background:#fff;transform:scale(1.04)}
.excel-wrapper .excel-image-lightbox button:focus-visible{outline:3px solid #60a5fa;outline-offset:2px}
.excel-wrapper .loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.96);z-index:999;backdrop-filter:blur(6px)}
.excel-wrapper .loading-card{width:min(100%,460px);display:flex;align-items:center;gap:18px;padding:22px;border-radius:24px;background:rgba(255,255,255,.92);border:1px solid rgba(33,163,102,.1);box-shadow:0 22px 48px rgba(18,36,27,.12)}
.excel-wrapper .loading-brand{flex-shrink:0;width:78px;height:78px;display:flex;align-items:center;justify-content:center;border-radius:22px;background:linear-gradient(135deg,rgba(33,163,102,.14),rgba(33,163,102,.04));color:#1a7f50;font-size:18px;font-weight:900;letter-spacing:0}
.excel-wrapper .loading-copy{min-width:0;flex:1}
.excel-wrapper .loading-kicker{display:block;color:#21a366;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.excel-wrapper .loading-copy strong{display:block;margin-top:6px;color:#183828;font-size:20px;line-height:1.3}
.excel-wrapper .loading-copy p{margin:8px 0 0;color:#64748b;font-size:13px;line-height:1.5}
.excel-wrapper .loading-spinner{width:28px;height:28px;border-radius:999px;border:3px solid rgba(33,163,102,.16);border-top-color:#21a366;animation:file-viewer-spreadsheet-loading-spin .8s linear infinite}
.excel-wrapper .error{position:absolute;left:50%;top:50%;z-index:1000;transform:translate(-50%,-50%);max-width:min(520px,calc(100% - 48px));padding:16px 18px;border-radius:16px;background:#fff7ed;color:#9a3412;border:1px solid rgba(234,88,12,.18);box-shadow:0 18px 42px rgba(154,52,18,.12);font-size:14px;line-height:1.6}
.excel-wrapper .toolbar{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px;border-top:1px solid #e5e7eb;background:#f8fafc}
.excel-wrapper .btn-group{min-width:0;max-width:100%;flex:1 1 auto;display:flex;align-items:center;gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-gutter:stable;scrollbar-width:thin;overscroll-behavior-x:contain}
.excel-wrapper .sheet-tab{flex:0 0 auto;width:max-content;min-width:72px;max-width:min(260px,70vw);height:30px;border:1px solid transparent;border-radius:8px;padding:0 12px;background:transparent;color:#526173;font:inherit;font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.excel-wrapper .sheet-tab:hover{background:#edf2f7}
.excel-wrapper .sheet-tab.active{border-color:rgba(33,163,102,.28);background:rgba(33,163,102,.12);color:#137347}
.excel-wrapper .summary{flex:0 0 auto;max-width:42%;overflow:hidden;color:#64748b;font-size:12px;font-weight:700;white-space:nowrap;text-overflow:ellipsis}
.excel-wrapper .hidden{display:none!important}
.excel-wrapper[data-spreadsheet-theme='dark']{color-scheme:dark;background:var(--file-viewer-render-surface-background,#0f172a);color:#e5e7eb}
.excel-wrapper[data-spreadsheet-theme='dark'] .table-wrapper{background:#111827}
.excel-wrapper[data-spreadsheet-theme='dark'] .toolbar{background:#111827;border-color:rgba(148,163,184,.22)}
.excel-wrapper[data-spreadsheet-theme='dark'] .sheet-tab{color:#cbd5e1}
.excel-wrapper[data-spreadsheet-theme='dark'] .sheet-tab:hover{background:#1f2937}
.excel-wrapper[data-spreadsheet-theme='dark'] .sheet-tab.active{border-color:rgba(52,211,153,.38);background:rgba(33,163,102,.2);color:#6ee7b7}
.excel-wrapper[data-spreadsheet-theme='dark'] .summary,.excel-wrapper[data-spreadsheet-theme='dark'] .sheet-loading-summary{color:#94a3b8}
.excel-wrapper[data-spreadsheet-theme='dark'] .loading{background:rgba(2,6,23,.9)}
.excel-wrapper[data-spreadsheet-theme='dark'] .loading-card{border-color:rgba(52,211,153,.2);background:rgba(17,24,39,.96);box-shadow:0 24px 58px rgba(0,0,0,.42)}
.excel-wrapper[data-spreadsheet-theme='dark'] .loading-copy strong{color:#f0fdf4}
.excel-wrapper[data-spreadsheet-theme='dark'] .loading-copy p{color:#94a3b8}
.excel-wrapper[data-spreadsheet-theme='dark'] .error{border-color:rgba(251,146,60,.28);background:#2a1710;color:#fdba74;box-shadow:0 20px 48px rgba(0,0,0,.36)}
@keyframes file-viewer-spreadsheet-loading-spin{to{transform:rotate(360deg)}}
@keyframes file-viewer-spreadsheet-loading-pulse{0%,100%{opacity:.55;transform:scale(.9)}50%{opacity:1;transform:scale(1)}}
@media (max-width:720px){.excel-wrapper .toolbar{align-items:stretch;flex-direction:column}.excel-wrapper .btn-group{flex:0 0 auto}.excel-wrapper .summary{max-width:none;white-space:normal}.excel-wrapper .sheet-loading{left:12px;right:12px;bottom:58px;justify-content:center}.excel-wrapper .loading-card{margin:18px;flex-direction:column;text-align:center}.excel-wrapper .excel-image-lightbox button{top:12px;right:12px}}
@media (prefers-reduced-motion:reduce){.excel-wrapper .excel-image-lightbox,.excel-wrapper .excel-image-lightbox img,.excel-wrapper .excel-image-lightbox button{transition:none}}
`, pl = (fl + $s + Ws).replace(/\.excel-wrapper/g, Mt), gl = (e) => typeof e == "function", Zr = (e) => e && typeof e == "object" ? e : null, ml = () => {
  const e = typeof globalThis > "u" ? null : globalThis;
  return e?.EVirtTable;
}, pi = (e) => {
  const t = Zr(e), r = Zr(t?.default), o = Zr(t?.["module.exports"]), n = ml(), l = [
    e,
    t?.default,
    t?.EVirtTable,
    t?.["module.exports"],
    r?.default,
    r?.EVirtTable,
    o?.default,
    o?.EVirtTable,
    n
  ].find(gl);
  if (!l) {
    const d = t ? Object.keys(t).join(", ") : typeof e;
    throw new Error(`Unable to resolve e-virt-table constructor from module exports: ${d}`);
  }
  return l;
}, gi = (e) => ul.every((t) => e.includes(t)), mi = (e) => [
  e,
  typeof document > "u" ? null : document
].filter((t, r, o) => !!t && o.indexOf(t) === r), ao = (e) => e.flatMap((t) => {
  var r;
  return Array.from(((r = t.head) === null || r === void 0 ? void 0 : r.querySelectorAll("style")) || []);
});
let Nn = "";
const vi = (e) => {
  var t;
  const r = ao(mi(e));
  for (let o = r.length - 1; o >= 0; o -= 1) {
    const n = ((t = r[o]) === null || t === void 0 ? void 0 : t.textContent) || "";
    if (gi(n))
      return n;
  }
  return "";
}, vl = async (e) => {
  const t = mi(e), r = new Set(ao(t)), o = await import("./index.es-BRS4CZdp.js"), n = ao(t).filter((l) => !r.has(l) && gi(l.textContent || "")), i = n[n.length - 1];
  return i && (Nn = i.textContent || ""), n.forEach((l) => l.remove()), {
    constructor: pi(o),
    styleText: Nn || vi(e)
  };
}, wi = (e, t) => {
  const r = t ? `:host,${Mt}` : Mt, o = t ? `:host(.dark),${Mt}[data-spreadsheet-theme='dark']` : `${Mt}[data-spreadsheet-theme='dark']`, n = (i) => {
    const l = i.trim();
    return l === ":root" ? r : l === ".dark" ? o : `${Mt} ${l}`;
  };
  return e.replace(/@keyframes\s+rotate\b/g, `@keyframes ${Fn}`).replace(/animation:\s*rotate\b/g, `animation:${Fn}`).replace(/(^|})\s*(:root|\.dark|\.e-virt-table-[^{}]+)\{/g, (i, l, d) => {
    const h = d.split(",").map(n).join(",");
    return `${l}${h}{`;
  });
}, pt = (e) => e.ownerDocument.defaultView, wl = (e) => ga(e.ownerDocument), bi = (e, t) => {
  if (e) {
    if (typeof e == "function") {
      e(t);
      return;
    }
    e.handleEvent(t);
  }
};
class bl {
  constructor(t) {
    this.onmessage = null, this.onerror = null, this.destroyed = !1, this.listeners = /* @__PURE__ */ new Map(), this.abort = new AbortController(), this.parserPromise = null, this.context = null, this.targetWindow = t;
  }
  addEventListener(t, r) {
    var o;
    this.listeners.has(t) || this.listeners.set(t, /* @__PURE__ */ new Set()), (o = this.listeners.get(t)) === null || o === void 0 || o.add(r);
  }
  removeEventListener(t, r) {
    var o;
    (o = this.listeners.get(t)) === null || o === void 0 || o.delete(r);
  }
  terminate() {
    this.destroyed = !0, this.abort.abort(), this.listeners.clear();
  }
  postMessage(t) {
    this.handleMessage(t);
  }
  async loadParser() {
    this.parserPromise || (this.parserPromise = import("./parser-DhTdC-86.js"));
    const t = await this.parserPromise;
    return this.context || (this.context = t.createSpreadsheetParserContext()), t;
  }
  dispatch(t, r) {
    var o;
    (o = this.listeners.get(t)) === null || o === void 0 || o.forEach((n) => bi(n, r));
  }
  dispatchMessage(t) {
    var r;
    const o = this.targetWindow, n = o?.MessageEvent || (typeof MessageEvent < "u" ? MessageEvent : void 0), i = n ? new n("message", { data: t }) : { type: "message", data: t };
    (r = this.onmessage) === null || r === void 0 || r.call(this, i), this.dispatch("message", i);
  }
  dispatchError(t) {
    var r;
    const o = t instanceof Error ? t.message : String(t), n = this.targetWindow, i = n?.ErrorEvent || (typeof ErrorEvent < "u" ? ErrorEvent : void 0), l = i ? new i("error", { message: o, error: t }) : { type: "error", message: o, error: t };
    (r = this.onerror) === null || r === void 0 || r.call(this, l), this.dispatch("error", l);
  }
  async handleMessage(t) {
    if (!this.destroyed)
      try {
        const r = await this.loadParser();
        (await r.handleSpreadsheetWorkerRequest(this.context || r.createSpreadsheetParserContext(), t, this.abort.signal)).forEach((n) => {
          this.destroyed || this.dispatchMessage(n);
        });
      } catch (r) {
        this.destroyed || this.dispatchError(r);
      }
  }
}
class xl {
  constructor(t, r) {
    this.createFallback = r, this.onmessage = null, this.onerror = null, this.destroyed = !1, this.usingFallback = !1, this.hasPrimaryMessage = !1, this.pendingMessages = [], this.listeners = /* @__PURE__ */ new Map(), this.handleMessage = (o) => {
      var n;
      this.destroyed || (this.usingFallback || (this.hasPrimaryMessage = !0, this.pendingMessages.length = 0), (n = this.onmessage) === null || n === void 0 || n.call(this, o), this.dispatch("message", o));
    }, this.handleError = (o) => {
      var n;
      if (!this.destroyed) {
        if (!this.usingFallback && !this.hasPrimaryMessage) {
          this.switchToFallback(o);
          return;
        }
        (n = this.onerror) === null || n === void 0 || n.call(this, o), this.dispatch("error", o);
      }
    }, this.active = t, this.attach(t);
  }
  addEventListener(t, r) {
    var o;
    this.listeners.has(t) || this.listeners.set(t, /* @__PURE__ */ new Set()), (o = this.listeners.get(t)) === null || o === void 0 || o.add(r);
  }
  removeEventListener(t, r) {
    var o;
    (o = this.listeners.get(t)) === null || o === void 0 || o.delete(r);
  }
  terminate() {
    this.destroyed = !0, this.detach(this.active), this.active.terminate(), this.pendingMessages.length = 0, this.listeners.clear();
  }
  postMessage(t) {
    this.destroyed || (!this.usingFallback && !this.hasPrimaryMessage && this.pendingMessages.push(t), this.active.postMessage(t));
  }
  attach(t) {
    t.addEventListener("message", this.handleMessage), t.addEventListener("error", this.handleError);
  }
  detach(t) {
    t.removeEventListener("message", this.handleMessage), t.removeEventListener("error", this.handleError);
  }
  dispatch(t, r) {
    var o;
    (o = this.listeners.get(t)) === null || o === void 0 || o.forEach((n) => bi(n, r));
  }
  switchToFallback(t) {
    var r;
    const o = this.pendingMessages.splice(0);
    this.detach(this.active), this.active.terminate(), this.usingFallback = !0, this.hasPrimaryMessage = !1;
    try {
      this.active = this.createFallback(), this.attach(this.active), console.warn("[file-viewer] Spreadsheet Worker 自动模式启动失败，已回退到主线程解析。", t.message || t.type), o.forEach((n) => this.active.postMessage(n));
    } catch (n) {
      const i = typeof window < "u" ? window : void 0, l = i?.ErrorEvent || (typeof ErrorEvent < "u" ? ErrorEvent : void 0), d = n instanceof Error ? n.message : String(n), h = l ? new l("error", { message: d, error: n }) : { type: "error", message: d, error: n };
      (r = this.onerror) === null || r === void 0 || r.call(this, h), this.dispatch("error", h);
    }
  }
}
const Ar = (e) => new bl(pt(e)), xi = (e) => {
  var t, r, o;
  return (o = (r = (t = e?.options) === null || t === void 0 ? void 0 : t.spreadsheet) === null || r === void 0 ? void 0 : r.worker) !== null && o !== void 0 ? o : "auto";
}, yl = (e, t) => {
  var r;
  const o = (r = t?.options) === null || r === void 0 ? void 0 : r.spreadsheet, n = xi(t);
  if (n === !0)
    return !0;
  if (n === !1)
    return !1;
  const i = typeof o?.workerAutoThreshold == "number" && Number.isFinite(o.workerAutoThreshold) && o.workerAutoThreshold >= 0 ? o.workerAutoThreshold : hl;
  return e >= i;
}, On = (e, t, r) => xi(r) !== "auto" ? e : new xl(e, () => Ar(t)), _l = (e, t, r) => () => {
  var o;
  if (!yl(t, r))
    return Ar(e);
  const n = pt(e), i = n?.Worker || (typeof Worker < "u" ? Worker : void 0);
  if (!i)
    return Ar(e);
  const l = fa((o = r?.options) === null || o === void 0 ? void 0 : o.spreadsheet, wl(e));
  try {
    return On(new i(l, { type: "module" }), e, r);
  } catch (d) {
    try {
      return On(new i(l), e, r);
    } catch (h) {
      return console.warn("[file-viewer] Spreadsheet Worker 无法创建，已回退到主线程解析。", h || d), Ar(e);
    }
  }
}, yi = (e, t = pl) => {
  const r = e.createElement("style");
  return r.textContent = t, r;
}, El = (e, t, r) => {
  var o;
  if (!r)
    throw new Error("Unable to resolve the e-virt-table stylesheet for the spreadsheet render surface.");
  const n = t.getRootNode(), i = (o = t.ownerDocument.defaultView) === null || o === void 0 ? void 0 : o.ShadowRoot, l = !!i && n instanceof i, d = yi(e, wi(r, l));
  return d.dataset.fileViewerVendorStyle = "e-virt-table", d;
}, qt = (e, t) => {
  e.classList.toggle("hidden", t);
}, $n = (e) => Math.min(tr, Math.max(er, Number(e.toFixed(2)))), Jr = (e) => {
  if (e == null)
    return "";
  const t = `${e}`;
  return /[\t\r\n"]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}, Cl = (e) => Array.isArray(e) ? e.map((t) => Array.isArray(t) ? t.map(Jr).join("	") : Jr(t)).join(`
`) : Jr(e), In = (e, t) => {
  var r;
  const o = e.body;
  if (!o || typeof e.execCommand != "function")
    return !1;
  const n = e.activeElement, i = e.createElement("textarea");
  i.value = t, i.setAttribute("readonly", "true"), i.setAttribute("aria-hidden", "true"), Object.assign(i.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "1px",
    height: "1px",
    padding: "0",
    border: "0",
    opacity: "0",
    pointerEvents: "none"
  }), o.appendChild(i), i.focus({ preventScroll: !0 }), i.select(), i.setSelectionRange(0, i.value.length);
  let l = !1;
  try {
    l = e.execCommand("copy");
  } finally {
    i.remove(), (r = n?.focus) === null || r === void 0 || r.call(n, { preventScroll: !0 });
  }
  return l;
}, Sl = async (e, t) => {
  var r;
  const o = e.defaultView, n = (r = o?.navigator) === null || r === void 0 ? void 0 : r.clipboard;
  if (!!o?.isSecureContext && typeof n?.writeText == "function")
    try {
      return await n.writeText(t), !0;
    } catch {
      return In(e, t);
    }
  return In(e, t);
}, Ml = async (e, t, r, o) => {
  var n, i, l, d, h, c, m, p, g, f, v, y, C, $, V, W;
  const S = t.ownerDocument, F = await vl(S), Y = F.constructor, A = Dn(o?.i18n || o?.options), re = pa(), G = (l = (i = (n = S.defaultView) === null || n === void 0 ? void 0 : n.matchMedia) === null || i === void 0 ? void 0 : i.call(n, "(prefers-color-scheme: dark)").matches) !== null && l !== void 0 ? l : !1, ve = ia((d = o?.options) === null || d === void 0 ? void 0 : d.theme, G) === "dark", j = S.createElement("div");
  j.className = "excel-wrapper", j.dataset.fileViewerSpreadsheetRoot = "true", j.dataset.spreadsheetTheme = ve ? "dark" : "light", j.dataset.viewerSearchProvider = "spreadsheet", j.dataset.viewerZoomProvider = "xlsx";
  const ee = S.createElement("div");
  ee.className = "loading";
  const ye = S.createElement("div");
  ye.className = "loading-card";
  const D = S.createElement("div");
  D.className = "loading-brand", D.textContent = "XLSX";
  const we = S.createElement("div");
  we.className = "loading-copy";
  const Ce = S.createElement("span");
  Ce.className = "loading-kicker", A.text(Ce, "spreadsheet.loading.kicker");
  const Re = S.createElement("strong");
  Re.dataset.loadingTitle = "true", A.text(Re, "spreadsheet.loading.title");
  const Ne = S.createElement("p");
  A.text(Ne, "spreadsheet.loading.hint"), we.append(Ce, Re, Ne);
  const Se = S.createElement("span");
  Se.className = "loading-spinner", ye.append(D, we, Se), ee.appendChild(ye);
  const I = S.createElement("div");
  I.className = "error hidden";
  const z = S.createElement("span");
  z.setAttribute("role", "status");
  const _ = A.text(S.createElement("button"), "spreadsheet.password.retry");
  _.type = "button", _.className = "excel-password-retry hidden", I.append(z, _);
  const E = zs(S, A), L = S.createElement("div");
  L.className = "table-wrapper";
  const R = S.createElement("div");
  R.className = "sheet-loading hidden";
  const B = S.createElement("span");
  B.className = "sheet-loading-dot";
  const Q = S.createElement("span");
  A.text(Q, "spreadsheet.loading.streaming");
  const T = S.createElement("span");
  T.className = "sheet-loading-summary", R.append(B, Q, T);
  const P = S.createElement("div");
  P.className = "table-host";
  const N = S.createElement("div");
  N.className = "table-target";
  const J = S.createElement("div");
  J.className = "excel-image-viewport hidden";
  const te = S.createElement("div");
  te.className = "excel-image-layer", J.appendChild(te), P.append(N, J), L.append(R, P);
  const X = S.createElement("div");
  X.className = "excel-image-lightbox", X.dataset.open = "false", X.setAttribute("role", "dialog"), X.setAttribute("aria-modal", "true"), X.setAttribute("aria-hidden", "true");
  const q = S.createElement("img");
  A.attr(q, "alt", "image.lightbox.alt"), q.draggable = !1;
  const ae = S.createElement("button");
  ae.type = "button", A.attr(ae, "aria-label", "image.lightbox.close"), ae.textContent = "×", X.append(q, ae);
  const xe = S.createElement("div");
  xe.className = "toolbar";
  const se = S.createElement("div");
  se.className = "btn-group", A.attr(se, "aria-label", "spreadsheet.tabs.ariaLabel");
  const _e = S.createElement("div");
  _e.className = "summary", xe.append(se, _e);
  const Be = S.createElement("div");
  Be.className = "excel-body", Be.append(L), j.append(ee, I, Be, xe, X, E.element), t.replaceChildren(El(S, t, F.styleText), yi(S), j);
  let oe = [], K = !1, ue = null, ne = 0, me = "", ie, lr = 0, mt = !1, Me = !1, Ft, vt = 0, dr = 0, We = { ...Mr }, ze = !0, Ve = !1, po = 0, cr = [], hr = [], ur = [], fr = [], de = 1, pr = {
    scrollX: 0,
    scrollY: 0,
    width: 0,
    height: 0
  }, Oe = !0, b = Yr();
  const Nt = /* @__PURE__ */ new Map(), go = /* @__PURE__ */ new Map(), mo = /* @__PURE__ */ new Map();
  let x = null, Ot = { count: 0, height: 0 }, wt = null, bt = 0, xt = 0, gr = 0;
  const $t = [];
  let mr = { start: 0, end: 0 }, Ir = 1, Dr = 0, vr = 0, fe = !1;
  const Wr = nl(S);
  let yt = null, vo = !1, It = !1, Te = wa(), Dt = [], wo = /* @__PURE__ */ new Set(), bo = {}, _i = 0, Je = 0, je = null, _t, at = null, xo = 0, yo = 0, pe = null;
  const _o = new Promise((a) => {
    pe = a;
  }), Eo = ((c = (h = o?.options) === null || h === void 0 ? void 0 : h.spreadsheet) === null || c === void 0 ? void 0 : c.resizableColumns) === !0, Co = ((p = (m = o?.options) === null || m === void 0 ? void 0 : m.spreadsheet) === null || p === void 0 ? void 0 : p.resizableRows) === !0, So = ((f = (g = o?.options) === null || g === void 0 ? void 0 : g.spreadsheet) === null || f === void 0 ? void 0 : f.rowNumberMode) === "legacy-records" ? "legacy-records" : "source", wr = al((y = (v = o?.options) === null || v === void 0 ? void 0 : v.spreadsheet) === null || y === void 0 ? void 0 : y.fillViewport, r || ((C = o?.filename) === null || C === void 0 ? void 0 : C.split(".").pop())), Ei = new ll();
  let Wt = [];
  const Qe = aa(_l(t, e.byteLength, o), { logErrors: !1 }), zt = /* @__PURE__ */ new Map(), Et = () => oe.find((a) => a.id === ne), Ci = () => {
    const a = oe.filter((s) => !s.hidden);
    return a.length ? a : oe;
  }, ce = () => {
    var a;
    return ne ?? ((a = oe[0]) === null || a === void 0 ? void 0 : a.id);
  }, Ee = Ds({
    ready: _o,
    isVisibleSheet: (a) => oe.some((s) => s.id === a && !s.hidden),
    getScale: () => de,
    getState: () => ({
      zoom: zr(),
      scroll: Go(),
      spreadsheet: { sheetId: ce() }
    }),
    restoreState: ta,
    fit: (a) => $o(a),
    onNavigate: () => {
      Je += 1;
    },
    jump: (a) => Ko({ sheetId: a.sheetId, row: a.startRow, col: a.startCol }),
    clearJump: () => {
      je = null, _t = void 0;
      const a = at;
      at = null, a?.resolve(), x?.draw();
    }
  }), Xe = Os({
    root: j,
    toolbar: xe,
    body: Be,
    options: o?.options,
    i18n: o?.i18n,
    getSheetId: () => ne,
    navigate: (a) => {
      var s, u;
      Xe.hide(), (u = (s = Ee.provider).applyState) === null || u === void 0 || u.call(s, { spreadsheet: { range: {
        sheetId: a.sheetId,
        startRow: a.row,
        endRow: a.row,
        startCol: a.col,
        endCol: a.col
      } } });
    }
  }), Si = () => {
    var a;
    return ((a = Et()) === null || a === void 0 ? void 0 : a.comments) || [];
  }, Mi = (a, s, u = !0) => {
    const w = Et();
    w && (ue = [x?.ctx.scrollX || 0, x?.ctx.scrollY || 0, N.clientWidth, N.clientHeight], Xe.show(a, w, s, u));
  }, Ai = (a) => A("spreadsheet.comments.open", { cell: a.address }), ki = (a) => {
    let s = Math.max(0, a) + 1, u = "";
    for (; s > 0; ) {
      const w = (s - 1) % 26;
      u = String.fromCharCode(65 + w) + u, s = Math.floor((s - 1) / 26);
    }
    return u;
  }, Ri = (a, s) => ({
    id: `spreadsheet-cell-${a.sheet}-${a.row}-${a.col}`,
    index: s,
    line: a.row + 1,
    type: "block",
    label: `${a.sheetName}!${ki(a.col)}${a.row + 1}`,
    text: a.text,
    top: a.row * We.rowHeight,
    left: a.col * We.colWidth,
    width: We.colWidth,
    height: We.rowHeight,
    spreadsheet: {
      sheetId: a.sheet,
      row: a.row,
      col: a.col
    }
  }), Pt = (a, s, u = s.length ? 0 : -1) => {
    const w = s.length ? (u % s.length + s.length) % s.length : -1;
    return Dt = s, wo = new Set(s.map((M) => {
      var k;
      const O = (k = M.anchor) === null || k === void 0 ? void 0 : k.spreadsheet;
      return O ? `${O.sheetId}:${O.row}:${O.col}` : "";
    })), Te = {
      query: a,
      total: s.length,
      currentIndex: w,
      current: w >= 0 ? s[w] : null,
      matches: s
    }, x?.draw(), Te;
  }, Ti = (a, s) => {
    var u, w;
    if (Ee.contains(ce(), a, s))
      return "active";
    if (!wo.has(`${ce()}:${a}:${s}`))
      return;
    const M = (w = (u = Te.current) === null || u === void 0 ? void 0 : u.anchor) === null || w === void 0 ? void 0 : w.spreadsheet;
    return M?.sheetId === ce() && M.row === a && M.col === s ? "active" : "match";
  }, Mo = () => N.clientHeight || 0, Ao = () => !me && !Ve && (Oe || ze), Li = () => !Ao() && !me && Ve && po > 0, Pe = (a) => Math.max(1, Math.round(a * de)), ko = (a) => Math.max(0.1, Math.round(a * de)), Bt = () => {
    X.dataset.open === "true" && (X.dataset.open = "false", X.setAttribute("aria-hidden", "true"), delete X.dataset.imageId, yt?.isConnected && yt.focus({ preventScroll: !0 }), yt = null);
  }, Hi = (a) => {
    yt = S.activeElement instanceof HTMLElement ? S.activeElement : null, q.src = a.src, Wr.resolve(a).then((s) => {
      !fe && X.dataset.imageId === a.id && (q.src = s);
    }), X.dataset.imageId = a.id, X.dataset.open = "true", X.setAttribute("aria-hidden", "false"), ae.focus({ preventScroll: !0 });
  }, Fi = (a, s) => {
    var u;
    const w = J.getBoundingClientRect(), M = a - w.left, k = s - w.top;
    if (!(M < 0 || k < 0 || M > w.width || k > w.height) && !fr.some((O) => Ln(O, M, k)))
      return (u = ur.slice().reverse().find((O) => Ln(O, M, k))) === null || u === void 0 ? void 0 : u.drawing;
  }, Ro = (a) => {
    const s = Fi(a.clientX, a.clientY);
    s && (a.preventDefault(), a.stopPropagation(), Hi(s));
  }, To = (a) => {
    a.target === X && Bt();
  }, Lo = (a) => {
    a.key === "Escape" && X.dataset.open === "true" && (a.preventDefault(), Bt());
  };
  P.addEventListener("dblclick", Ro, !0), X.addEventListener("click", To), ae.addEventListener("click", Bt), S.addEventListener("keydown", Lo);
  const Ni = () => {
    var a;
    if (!oe.length)
      return A("spreadsheet.state.parsingWorkbook");
    const s = (a = Et()) === null || a === void 0 ? void 0 : a.name;
    return s ? A("spreadsheet.state.preparingSheetNamed", { name: s }) : A("spreadsheet.state.preparingSheet");
  }, Oi = () => {
    if (!vt)
      return "";
    const a = Array.from(b.windowRows.values()).reduce((s, u) => s + u.length, 0);
    return A("spreadsheet.state.cachedRows", {
      cached: a,
      total: vt
    });
  }, $i = () => {
    var a, s;
    const u = vt || ((a = Et()) === null || a === void 0 ? void 0 : a.rowCount) || 0, w = dr || ((s = Et()) === null || s === void 0 ? void 0 : s.colCount) || 0;
    return u ? w ? A("spreadsheet.state.rowsAndColumns", {
      rows: u,
      cols: w
    }) : A("spreadsheet.state.rows", { rows: u }) : "";
  }, zr = () => ({
    scale: de,
    label: `${Math.round(de * 100)}%`,
    canZoomIn: de < tr,
    canZoomOut: de > er,
    canReset: de !== 1,
    minScale: er,
    maxScale: tr
  }), Ii = () => {
    const a = N.querySelector(".e-virt-table-container"), s = a ? Math.max(a.offsetWidth - a.clientWidth, 0) : 0, u = a ? Math.max(a.offsetHeight - a.clientHeight, 0) : 0;
    return {
      vertical: s || Hn,
      horizontal: u || Hn
    };
  }, Ho = () => {
    var a, s, u;
    const w = Ii(), M = Math.max(pr.width - Pe(Rt) - w.vertical, 0), k = Math.max(pr.height - Pe(At) - w.horizontal, 0), O = !((a = b.freeze) === null || a === void 0) && a.columns ? Math.min(M, Math.max(0, ((s = x?.ctx.fixedLeftWidth) !== null && s !== void 0 ? s : 0) - Pe(Rt))) : 0, Z = !((u = b.freeze) === null || u === void 0) && u.rows ? Math.min(k, Ot.height) : 0, U = (tt) => {
      const He = ba(tt, b);
      return cl(He, {
        left: Pe(He.left),
        top: Pe(He.top),
        width: Pe(He.width),
        height: Pe(He.height)
      }, { ...pr, width: M, height: k }, O, Z);
    };
    ur = cr.flatMap(U), fr = hr.flatMap(U), qt(J, ur.length === 0 && fr.length === 0), Object.assign(J.style, {
      left: `${Pe(Rt)}px`,
      top: `${Pe(At)}px`,
      right: "auto",
      bottom: "auto",
      width: `${M}px`,
      height: `${k}px`
    });
    const ge = ur.map((tt, He) => {
      const Ue = tt.drawing, Ae = S.createElement("img");
      return Ae.className = "excel-image", Ae.src = Ue.src, Ae.alt = Ue.id, Ae.draggable = !1, Object.assign(Ae.style, Tn(tt)), Ae.dataset.imageIndex = `${He}`, Wr.resolve(Ue).then((ht) => {
        !fe && Ae.isConnected && Ae.src !== ht && (Ae.src = ht);
      }), Ae;
    }), Le = fr.map((tt) => {
      const He = Zs(S, tt.drawing);
      return Object.assign(He.style, Tn(tt)), He;
    });
    te.replaceChildren(...ge, ...Le);
  }, Vt = () => {
    requestAnimationFrame(() => {
      var a;
      (a = se.querySelector(".sheet-tab.active")) === null || a === void 0 || a.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: "smooth"
      });
    });
  }, be = () => {
    Xe.update(oe, K), qt(ee, !Ao());
    const a = ee.querySelector("[data-loading-title]");
    a && A.bind(a, (u) => {
      u.textContent = Ni();
    }), A.bind(z, (u) => {
      u.textContent = me ? va(ie || me, o?.options) : "";
    }), qt(I, !me), qt(_, !Ft), qt(R, !Li());
    const s = R.querySelector(".sheet-loading-summary");
    s && A.bind(s, (u) => {
      u.textContent = Oi();
    }), A.bind(_e, (u) => {
      u.textContent = $i();
    }), se.replaceChildren(...Ci().map((u) => {
      const w = S.createElement("button");
      return w.type = "button", w.className = `sheet-tab${ne === u.id ? " active" : ""}`, w.title = u.name, w.textContent = u.name, w.setAttribute("aria-pressed", ne === u.id ? "true" : "false"), w.addEventListener("click", () => ra(u.id)), w;
    })), Ho();
  }, Di = (a) => {
    Oe = a, be();
  }, Fo = (a, s) => {
    Di(!0), Qe.emit(a, s);
  }, Wi = (a, s) => new Promise((u, w) => {
    const M = ++_i;
    zt.set(M, { resolve: u, reject: w }), Qe.emit("searchWorkbook", {
      requestId: M,
      query: a,
      caseSensitive: s.caseSensitive === !0,
      wholeWord: s.wholeWord === !0,
      maxMatches: s.maxMatches
    });
  }), jt = (a, s) => {
    a.__baseHeight = s, a._height = ko(s);
  }, et = Fs({
    host: j,
    getState: () => b,
    getZoom: () => de,
    getFirstVisibleRow: () => x?.ctx.body.headIndex || 0,
    commit: (a) => {
      var s;
      if (fe || !b.active)
        return;
      const u = x?.ctx.body.headIndex || 0, w = Vr(u), M = x?.ctx.scrollY || 0, k = x?.ctx.scrollX || 0;
      let O = !1;
      for (const [U, ge] of a) {
        const Le = b.rows[U];
        !Le || Math.abs(((s = b.rowHeightCache.get(U)) !== null && s !== void 0 ? s : b.defaults.rowHeight) - ge) < 1e-3 || (b.autoRowHeights.set(U, ge), b.rowHeightCache.set(U, ge), jt(Le, ge), O = !0);
      }
      if (!O)
        return;
      b.autoHeightRevision++, ct();
      const Z = Vr(u) - w;
      Z && x && x.scrollTo(k, Math.max(0, M + Z)), jr();
    }
  }), Pr = () => {
    b.rowHeightCache.forEach((a, s) => {
      const u = b.rows[s];
      u && jt(u, a);
    });
  }, Ct = (a) => (Xe.hide(), de = $n(a), Pr(), et.invalidate(), ct(), re.emit(), be(), zr()), No = () => {
    const a = b.columns.reduce((k, O) => {
      const Z = O;
      if (Z.hide)
        return k;
      const U = Number(Z.width);
      return k + (Number.isFinite(U) && U > 0 ? U : We.colWidth);
    }, 0), s = ft(We.rowHeight, Mr.rowHeight);
    let u = 0, w = 0;
    b.rowHeightCache.forEach((k) => {
      u += ft(k, s), w += 1;
    });
    const M = At + u + Math.max(0, b.totalRows - w) * s;
    return { contentWidth: a, contentHeight: M };
  }, Oo = (a) => {
    var s, u;
    const w = No(), M = a.mode === "auto", k = a.viewportWidth || N.clientWidth || 0, O = a.viewportHeight || N.clientHeight || 0;
    if (!(k <= 0 || O <= 0))
      return ma({
        mode: M ? "width" : a.mode,
        viewportWidth: k,
        viewportHeight: O,
        contentWidth: w.contentWidth,
        contentHeight: w.contentHeight,
        minScale: (s = a.minScale) !== null && s !== void 0 ? s : er,
        maxScale: (u = a.maxScale) !== null && u !== void 0 ? u : M ? 1 : tr
      });
  }, $o = (a) => {
    if (!b.active || !b.columns.length)
      return {
        applied: !1,
        mode: a.mode,
        resize: a.resize,
        source: a.source,
        reason: "pending",
        provider: "zoom"
      };
    const s = Oo(a);
    if (!s)
      return {
        applied: !1,
        mode: a.mode,
        resize: a.resize,
        source: a.source,
        reason: "unmeasurable",
        provider: "zoom"
      };
    const u = Ct(s);
    return {
      applied: !0,
      mode: a.mode,
      resize: a.resize,
      scale: u.scale,
      source: a.source,
      provider: "zoom"
    };
  }, Io = () => {
    var a, s, u, w, M, k, O;
    const Z = Number((u = (s = (a = o?.options) === null || a === void 0 ? void 0 : a.initialViewState) === null || s === void 0 ? void 0 : s.scale) !== null && u !== void 0 ? u : (k = (M = (w = o?.options) === null || w === void 0 ? void 0 : w.initialViewState) === null || M === void 0 ? void 0 : M.zoom) === null || k === void 0 ? void 0 : k.scale);
    if (It || ((O = o?.options) === null || O === void 0 ? void 0 : O.fit) !== void 0 || Number.isFinite(Z) && Z > 0) {
      It = !0;
      return;
    }
    const U = Oo({
      mode: "auto",
      viewportWidth: N.clientWidth || t.clientWidth || 0,
      viewportHeight: N.clientHeight || t.clientHeight || 0
    });
    if (!U || U >= de) {
      U && (It = !0);
      return;
    }
    de = $n(U), Pr(), re.emit(), It = !0;
  };
  sa(j, {
    zoomIn: () => Ct(de + 0.1),
    zoomOut: () => Ct(de - 0.1),
    resetZoom: () => Ct(1),
    setZoom: Ct,
    fit: $o,
    getState: zr,
    subscribe: re.subscribe
  });
  const st = () => {
    po = b.loadingWindows.size, be();
  }, lt = () => {
    pr = {
      scrollX: x?.ctx.scrollX || 0,
      scrollY: x?.ctx.scrollY || 0,
      width: N.clientWidth || 0,
      height: N.clientHeight || 0
    }, Ho();
  }, zi = (a) => {
    var s, u, w, M;
    const k = x?.ctx.selector;
    k && (k.xArrCopy = a.xArr.slice(), k.yArrCopy = a.yArr.slice(), (u = x == null ? void 0 : (s = x.ctx).emit) === null || u === void 0 || u.call(s, "copyChange", {
      xArr: k.xArrCopy,
      yArr: k.yArrCopy,
      data: a.data
    }), (M = x == null ? void 0 : (w = x.ctx).emit) === null || M === void 0 || M.call(w, "draw"));
  }, Pi = (a) => {
    const s = Cl(a.data);
    Sl(S, s).then((u) => {
      if (u) {
        zi(a);
        return;
      }
      console.error("Spreadsheet copy failed: clipboard fallback returned false.");
    }).catch((u) => {
      console.error("Spreadsheet copy failed:", u);
    });
  }, Do = () => Ts({
    hostHeight: Mo(),
    darkMode: ve,
    resizableColumns: Eo,
    resizableRows: Co,
    comments: Si(),
    showComment: Mi,
    commentLabel: Ai,
    copySelection: Pi,
    searchCell: Ti,
    getRowPosition: (a) => x?.ctx.database.getPositionForRowIndex(a),
    getFrozenRowCount: () => {
      var a, s;
      const u = (s = (a = b.freeze) === null || a === void 0 ? void 0 : a.rows) !== null && s !== void 0 ? s : 0;
      if (!x || !u)
        return 0;
      const { body: w, database: M } = x.ctx;
      return ui(w.visibleHeight, Math.min(u, w.data.length), (k) => M.getPositionForRowIndex(k).bottom);
    },
    requestMergeAnchor: (a) => {
      const s = b, u = Qt(a, s.totalRows, s.windowSize);
      s.loadedWindows.has(u) || s.loadingWindows.has(u) || queueMicrotask(() => {
        !fe && b === s && Xt(u, !0);
      });
    },
    sheetDefaults: We,
    virtualState: b,
    zoomScale: de
  }), Wo = () => {
    const a = wr && b.active ? Ei.build(b, N.clientWidth, Math.max(Mo(), 240), de) : { columns: b.columns, rows: b.rows }, s = ps(a.columns, de, N.clientWidth);
    return b.visibleFrozenColumns = s.frozenColumns, {
      config: Do(),
      columns: s.columns,
      rows: a.rows
    };
  }, Bi = () => {
    mr = { start: 0, end: 0 }, Ir = 1, Dr = 0;
  }, zo = (a, s) => {
    !b.active || !b.totalRows || Ca({
      startRow: a,
      endRow: s,
      direction: Ir,
      totalRows: b.totalRows,
      windowSize: b.windowSize
    }).forEach((u) => Xt(u, !0));
  }, dt = () => {
    !x || fe || (xt && cancelAnimationFrame(xt), xt = requestAnimationFrame(() => {
      if (xt = 0, !x || !b.active || !b.totalRows || fe)
        return;
      const a = [x.ctx.scrollX || 0, x.ctx.scrollY || 0, N.clientWidth, N.clientHeight];
      ue && a.some((k, O) => k !== ue?.[O]) && (Xe.hide(), ue = null);
      const s = Math.max(x.ctx.body.headIndex || 0, 0), u = Math.max(x.ctx.body.tailIndex || s, s), w = x.ctx.scrollY || 0, M = x.ctx.scrollX || 0;
      (M !== xo || w !== yo) && (xo = M, yo = w, Ee.notify("scroll", "viewer")), Ir = w >= Dr ? 1 : -1, Dr = w, mr = { start: s, end: u }, lt(), zo(s, u);
      for (let k = 0; k < Ot.count; k += b.windowSize)
        Xt(k, !0);
    }));
  }, br = () => x || (x = new Y(N, {
    data: [],
    columns: [],
    config: Do()
  }), fi(x.ctx), Ot = dl(x, () => {
    var a, s;
    return (s = (a = b.freeze) === null || a === void 0 ? void 0 : a.rows) !== null && s !== void 0 ? s : 0;
  }), x.on("overlayerChange", () => {
    if (_t) {
      const a = _t;
      _t = void 0, requestAnimationFrame(a);
    }
    Xe.restoreCellFocus();
  }), x.on("drawView", () => {
    _t && x?.draw();
  }), x.on("onScrollX", dt), x.on("onScrollY", dt), x.on("resize", dt), x.on("resizeColumnChange", ji), x.on("resizeRowChange", Xi), x), Po = (a, s = !1) => {
    const u = Wo();
    if (a.loadConfig(u.config), a.loadColumns(u.columns), a.loadData(u.rows), Wt = u.rows, a.draw(), lt(), s) {
      requestAnimationFrame(() => {
        a.scrollTo(0, 0), a.draw(), lt(), dt();
      });
      return;
    }
    dt();
  };
  function ct() {
    const a = br(), { config: s, columns: u, rows: w } = Wo();
    a.loadConfig(s), b.active && u.length && a.loadColumns(u), wr && b.active && w !== Wt && (a.loadData(w), Wt = w), a.doLayout(), a.draw(), lt(), dt();
  }
  const Bo = () => {
    gr += 1;
    const a = pt(t);
    for (; $t.length; ) {
      const s = $t.pop();
      s !== void 0 && a?.clearTimeout(s);
    }
  }, Vo = () => {
    if (fe || !x || !b.active)
      return;
    const a = N.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || (Io(), et.enqueue(b.autoHeightCells.keys()), ct());
  }, jo = () => {
    var a;
    Bo();
    const s = gr, u = pt(t);
    if (!u)
      return;
    [0, 32, 120, 300, 700].forEach((M) => {
      const k = u.setTimeout(() => {
        const O = $t.indexOf(k);
        O >= 0 && $t.splice(O, 1), u.requestAnimationFrame(() => {
          s === gr && Vo();
        });
      }, M);
      $t.push(k);
    }), (a = S.fonts) === null || a === void 0 || a.ready.then(() => {
      s === gr && Vo();
    }).catch(() => {
    });
  };
  function Xo(a, s, u) {
    for (const w of a) {
      if (`${w.key}` === s)
        return w.width = u, !0;
      if (Array.isArray(w.children) && Xo(w.children, s, u))
        return !0;
    }
    return !1;
  }
  function Vi() {
    var a;
    try {
      (a = x?.setCustomHeader) === null || a === void 0 || a.call(x, { resizableData: {} }, !0);
    } catch {
    }
  }
  function ji(a) {
    if (!Eo || fe)
      return;
    const s = a?.key === void 0 ? "" : `${a.key}`, u = Number(a?.width);
    if (!s || s === so || !Number.isFinite(u) || u <= 0)
      return;
    const w = Math.max(1, Math.round(u / Math.max(de, 0.01)));
    if (!Xo(b.columns, s, Math.max(w, Math.round(Vn / Math.max(de, 1)))))
      return;
    const k = ce();
    k !== void 0 && Nt.set(k, b), queueMicrotask(() => {
      fe || !x || (Vi(), et.invalidate(), ct());
    });
  }
  function Xi(a) {
    if (!Co || fe)
      return;
    const s = Number(a?.rowIndex), u = Number(a?.height);
    if (!Number.isInteger(s) || s < 0 || !Number.isFinite(u) || u <= 0)
      return;
    const w = b.rows[s];
    if (!w) {
      wr && Wt[s] && queueMicrotask(() => {
        !fe && x && ct();
      });
      return;
    }
    const M = ft(Math.max(jn, Math.round(u / Math.max(de, 0.01))), b.defaults.rowHeight);
    jt(w, M), b.rowHeightOverrides.set(s, M), b.autoRowHeights.delete(s), b.autoHeightRevision++, b.rowHeightCache.set(s, M);
    const k = ce();
    k !== void 0 && Nt.set(k, b), ct();
  }
  function Xt(a = 0, s = !0) {
    const u = ce();
    if (u === void 0)
      return;
    const w = kr(a, b.totalRows, b.windowSize);
    b.loadedWindows.has(w) || b.loadingWindows.has(w) || (b.loadingWindows.add(w), st(), b.active && (on(b.rows, b.totalRows, w, Ke.Loading, b.windowSize), x?.draw()), me = "", Fo("parseSheet", {
      sheet: u,
      startRow: w,
      pageSize: b.windowSize,
      sessionId: vr
    }), s && (Oe = !1, be()));
  }
  const Ui = (a) => {
    var s;
    const u = a.meta;
    if (!u)
      return;
    const { columns: w, dataKeys: M } = fs(a, So);
    b = {
      ...Yr(b.windowSize),
      active: !0,
      totalRows: u.totalRows,
      totalCols: u.totalCols,
      indexOffset: us(a, So),
      defaults: a.defaults,
      freeze: (s = a.structure) === null || s === void 0 ? void 0 : s.freeze,
      dataKeys: M,
      rows: _a(u.totalRows),
      columns: w
    }, We = a.defaults, vt = u.totalRows, dr = u.totalCols, st();
  }, Gi = (a) => {
    b.dataKeys.forEach((s) => {
      delete a[s];
    });
  }, Yi = (a) => {
    Array.isArray(a) && a.forEach((s, u) => {
      var w;
      if (s === void 0)
        return;
      const M = b.rows[u];
      if (!M)
        return;
      b.fixedHeightRows.add(u);
      const k = ft(s, b.defaults.rowHeight);
      b.sourceRowHeights.set(u, k);
      const O = k <= 0.1 ? k : (w = b.rowHeightOverrides.get(u)) !== null && w !== void 0 ? w : k;
      jt(M, O), b.rowHeightCache.set(u, O);
    });
  }, qi = (a) => {
    var s, u, w, M;
    const k = a.meta;
    if (!k)
      return;
    const O = [], Z = Math.min(k.endRow, b.totalRows);
    for (let U = k.startRow; U < Z; U += 1) {
      const ge = b.rows[U], Le = U - k.startRow;
      if (!ge)
        continue;
      Gi(ge), (((s = a.data) === null || s === void 0 ? void 0 : s[Le]) || []).forEach((ht, na) => {
        ht === "" || ht === null || ht === void 0 || (ge[Ze(na)] = ht);
      });
      const He = vn(a.rowHeights, Le, b.defaults.rowHeight), Ue = ft(vn((u = a.structure) === null || u === void 0 ? void 0 : u.rowHeights, U, He), b.defaults.rowHeight);
      b.sourceRowHeights.set(U, Ue);
      const Ae = Ue <= 0.1 ? Ue : (w = b.rowHeightOverrides.get(U)) !== null && w !== void 0 ? w : b.fixedHeightRows.has(U) ? Ue : (M = b.autoRowHeights.get(U)) !== null && M !== void 0 ? M : Ue;
      jt(ge, Ae), ge[ir] = Ke.Loaded, b.rowHeightCache.set(U, Ae), O.push(U);
    }
    b.windowRows.set(k.startRow, O);
  }, Ki = (a) => {
    const s = a.meta;
    if (!s)
      return;
    const u = [];
    for (let w = s.startRow; w < s.endRow; w++)
      b.autoHeightCells.delete(w);
    Object.entries(a.cell || {}).forEach(([w, M]) => {
      const [k, O] = w.split("-").map(Number), Z = Ie(s.startRow + k, O + 1), U = Rs(M);
      if (U) {
        if (b.cellCache.set(Z, U), U.wrapText) {
          const ge = s.startRow + k, Le = b.autoHeightCells.get(ge) || /* @__PURE__ */ new Set();
          Le.add(O), b.autoHeightCells.set(ge, Le);
        }
        u.push(Z);
      }
    }), b.windowCells.set(s.startRow, u);
  }, Uo = (a) => {
    b.mergeStartMap.clear(), b.mergeCoveredMap.clear(), a.forEach((s) => {
      const u = Ie(s.row, s.col + 1);
      b.mergeStartMap.set(u, {
        ...s,
        col: s.col + 1
      });
      for (let w = 0; w < s.rowspan; w += 1)
        for (let M = 0; M < s.colspan; M += 1) {
          if (w === 0 && M === 0)
            continue;
          const k = Ie(s.row + w, s.col + M + 1);
          b.mergeCoveredMap.set(k, u);
        }
    });
  }, Zi = (a) => {
    const s = a.structure, u = s?.merge;
    if (u)
      Uo(u);
    else {
      const w = a.meta;
      w && !b.mergeStartMap.size && Uo((a.merge || []).map((M) => ({
        ...M,
        row: M.row + w.startRow
      })));
    }
    if (s?.rowSizing && (b.autoHeightDisabled = s.rowSizing.autoHeightDisabled === !0, s.rowSizing.fixedRows.forEach((w) => b.fixedHeightRows.add(w))), Yi(s?.rowHeights), s?.images) {
      cr = s.images;
      const w = ce();
      w !== void 0 && go.set(w, s.images);
    }
    if (s?.charts) {
      hr = s.charts;
      const w = ce();
      w !== void 0 && mo.set(w, s.charts);
    }
  }, Ji = (a) => {
    var s;
    const u = a.meta;
    if (!u)
      return;
    const w = !Ve;
    b.active || Ui(a), Zi(a), qi(a), Ki(a), Io(), et.enqueue(b.windowRows.get(u.startRow) || []), b.loadedWindows.add(u.startRow), b.loadingWindows.delete(u.startRow), st(), Ve = !0;
    const M = ce();
    M !== void 0 && Nt.set(M, b), w ? Po(br(), !0) : x?.draw(), Oe = !1, ze = !1, be(), vo || (vo = !0, (s = o?.onProgressiveRender) === null || s === void 0 || s.call(o)), w && jo(), qo(), Xr(), jr(), zo(mr.start, mr.end);
  }, Qi = () => {
    var a, s;
    et.cancel(), me = "", vt = 0, dr = 0, We = { ...Mr }, cr = [], hr = [], b = Yr(ya((s = (a = Et()) === null || a === void 0 ? void 0 : a.colCount) !== null && s !== void 0 ? s : 0)), Ve = !1, Bi(), st(), lt(), x && (x.loadColumns([]), x.loadData([]), Wt = [], x.scrollTo(0, 0), x.draw());
  }, Br = () => {
    const a = ce();
    a === void 0 || !b.active || Nt.set(a, b);
  }, ea = (a) => {
    const s = Nt.get(a);
    return s ? (s.loadingWindows.clear(), b = s, et.invalidate(), Pr(), me = "", vt = s.totalRows, dr = s.totalCols, We = s.defaults, cr = go.get(a) || [], hr = mo.get(a) || [], Ve = s.loadedWindows.size > 0, ze = !Ve, st(), queueMicrotask(() => {
      fe || b !== s || a !== ce() || (Po(br()), lt(), jo());
    }), !0) : !1;
  }, xr = () => {
    const a = ce();
    if (a === void 0) {
      Oe = !1, ze = !1, be();
      return;
    }
    if (vr += 1, ea(a)) {
      Oe = !1, be();
      return;
    }
    ze = !0, Qi(), Xt(0, !1);
  }, Vr = (a) => {
    var s;
    let u = Pe(At);
    for (let w = 0; w < a; w += 1) {
      const M = (s = b.rowHeightCache.get(w)) !== null && s !== void 0 ? s : b.defaults.rowHeight;
      u += ko(M);
    }
    return u;
  };
  function Go() {
    const a = No(), s = Math.max(N.clientWidth, a.contentWidth * de), u = Math.max(N.clientHeight, a.contentHeight * de), w = x?.ctx.scrollY || 0, M = x?.ctx.scrollX || 0;
    return {
      top: w,
      left: M,
      width: s,
      height: u,
      clientWidth: N.clientWidth,
      clientHeight: N.clientHeight,
      topRatio: u > N.clientHeight ? w / (u - N.clientHeight) : 0,
      leftRatio: s > N.clientWidth ? M / (s - N.clientWidth) : 0
    };
  }
  function ta(a, s) {
    var u, w, M, k, O;
    if (!s())
      return;
    const Z = Number((u = a.scale) !== null && u !== void 0 ? u : (w = a.zoom) === null || w === void 0 ? void 0 : w.scale), U = Number.isFinite(Z) && Z > 0;
    if (U && (It = !0, Ct(Z)), !((M = a.spreadsheet) === null || M === void 0) && M.range || !oe.length)
      return;
    const ge = (O = (k = a.spreadsheet) === null || k === void 0 ? void 0 : k.sheetId) !== null && O !== void 0 ? O : ce();
    if (!(ge === ce() && !a.scroll && (!U || Ve)))
      return new Promise((Le) => {
        at = { state: a, sheetId: ge, isCurrent: s, resolve: Le }, ge !== ce() && (Br(), ne = ge, be(), xr(), Vt()), qo();
      });
  }
  function Yo(a, s, u) {
    x && (_t = u, x.scrollTo(a, s), x.draw(), lt(), dt());
  }
  function qo() {
    const a = at;
    !a || !x || !b.active || a.sheetId !== ce() || requestAnimationFrame(() => requestAnimationFrame(() => {
      if (at !== a || !a.isCurrent() || !x || fe)
        return;
      const s = a.state.scroll, u = Go(), w = (O, Z, U) => Number.isFinite(O) ? Number(O) : Number.isFinite(Z) ? Number(Z) * U : 0, M = w(s?.left, s?.leftRatio, Math.max(0, u.width - u.clientWidth)), k = w(s?.top, s?.topRatio, Math.max(0, u.height - u.clientHeight));
      Yo(Math.max(0, M), Math.max(0, k), () => {
        at !== a || !a.isCurrent() || (at = null, a.resolve());
      });
    }));
  }
  function jr() {
    const a = je;
    !a || a.sheetId !== ce() || !b.loadedWindows.has(Qt(a.row, b.totalRows, b.windowSize)) || !x || requestAnimationFrame(() => {
      var s, u;
      if (fe || !x || je !== a || a.sheetId !== ce())
        return;
      je = null;
      const w = Ee.isPending(), M = Ee.prepare(b.totalRows, b.totalCols);
      if (w && !M)
        return;
      const k = a.row < Ot.count ? x.ctx.scrollY || 0 : Math.max(0, Vr(a.row) - Math.max(Ot.height, N.clientHeight * 0.35)), O = gs($r(b.columns, de), b.dataKeys[a.col] || Ze(a.col)), Z = O === void 0 || a.col < ((s = b.visibleFrozenColumns) !== null && s !== void 0 ? s : 0) ? x.ctx.scrollX || 0 : Math.max(0, O - Math.max((u = x.ctx.fixedLeftWidth) !== null && u !== void 0 ? u : 0, N.clientWidth / 2));
      Yo(Z, k, M ?? void 0);
    });
  }
  function Xr() {
    const a = je;
    if (!a || a.sheetId !== ce() || !b.totalRows)
      return;
    const s = Qt(a.row, b.totalRows, b.windowSize);
    if (b.loadedWindows.has(s)) {
      jr();
      return;
    }
    Xt(s, !1);
  }
  function Ur(a) {
    var s;
    const u = (s = a?.anchor) === null || s === void 0 ? void 0 : s.spreadsheet;
    Ko(u || null);
  }
  function Ko(a) {
    var s;
    if (Xe.hide(), je = a, !!a) {
      if (a.sheetId !== ce()) {
        Br(), ne = a.sheetId, be(), xr(), Vt();
        const u = pt(t);
        (s = u?.queueMicrotask) === null || s === void 0 || s.call(u, Xr);
        return;
      }
      Xr();
    }
  }
  function ra(a) {
    if (Xe.hide(), Je += 1, Ee.cancel(), ne === a) {
      Vt();
      return;
    }
    Br(), ne = a, be(), xr(), Vt();
  }
  Qe.onWorkerEvent("searchWorkbook", ({ requestId: a, matches: s }) => {
    if (typeof a != "number")
      return;
    const u = zt.get(a);
    u && (zt.delete(a), u.resolve(Array.isArray(s) ? s : []));
  }), la(j, {
    async search(a, s = {}) {
      Ee.cancel();
      const u = a.replace(/\s+/g, " ").trim();
      bo = s;
      const w = ++Je;
      if (!u)
        return je = null, Pt("", []);
      if (await _o, w !== Je || fe || me || !oe.length)
        return Te;
      const M = await Wi(u, bo);
      if (w !== Je || fe)
        return Te;
      const k = M.map((Z, U) => ({
        id: `spreadsheet-search-${Z.sheet}-${Z.row}-${Z.col}-${U}`,
        index: U,
        text: Z.matchText,
        anchor: Ri(Z, U),
        line: Z.row + 1
      })), O = Pt(u, k);
      return Ur(O.current), O;
    },
    next() {
      if (Je += 1, Ee.cancel(), !Dt.length)
        return Te;
      const a = Pt(Te.query, Dt, Te.currentIndex + 1);
      return Ur(a.current), a;
    },
    previous() {
      if (Je += 1, Ee.cancel(), !Dt.length)
        return Te;
      const a = Pt(Te.query, Dt, Te.currentIndex - 1);
      return Ur(a.current), a;
    },
    clear() {
      return Ee.cancel(), Je += 1, je = null, Pt("", []);
    },
    getState() {
      return Te;
    }
  }), da(j, Ee.provider);
  const oa = re.subscribe(() => {
    Ee.notify("zoom-change", "viewer");
  }), Zo = (a) => {
    var s, u;
    Me = a !== void 0, Fo("parseWorkbook", {
      workbook: e,
      fileType: r,
      filename: o?.filename,
      textEncoding: (u = (s = o?.options) === null || s === void 0 ? void 0 : s.spreadsheet) === null || u === void 0 ? void 0 : u.textEncoding,
      includeEmptySheets: wr,
      ...a === void 0 ? {} : { password: a }
    });
  }, yr = (a, s) => {
    pe?.(), pe = null, ze = !1, Oe = !1, Ft = s, ie = A.error(a), me = ie.message, be(), s && _.focus({ preventScroll: !0 });
  }, Jo = async (a, s) => {
    var u, w, M;
    if (fe || mt)
      return;
    mt = !0, Ft = void 0, ie = void 0, me = "", ze = !1, Oe = !1, be();
    const k = (u = o?.options) === null || u === void 0 ? void 0 : u.spreadsheet, O = ++lr;
    let Z;
    try {
      O === 1 && a === "encrypted" && typeof k?.password == "string" ? Z = k.password : k?.requestPassword ? Z = await k.requestPassword({
        filename: (w = o?.filename) !== null && w !== void 0 ? w : "",
        attempt: O,
        reason: a,
        error: s,
        signal: o?.signal
      }) : Z = await E.request(a);
    } catch {
      fe || yr("spreadsheet.password.decryptFailed", "read-failed");
      return;
    } finally {
      mt = !1;
    }
    fe || !((M = o?.signal) === null || M === void 0) && M.aborted || (Z == null ? yr("spreadsheet.password.cancelled", a) : Zo(Z));
  };
  _.addEventListener("click", () => {
    Ft && Jo(Ft, ie);
  }), Qe.onWorkerEvent("sheets", ({ sheets: a, commentsError: s }) => {
    Me = !1, oe = a, K = !!s, pe?.(), pe = null;
    const u = a.find((w) => !w.hidden) || a[0];
    if (u) {
      ne = u.id, be(), xr(), Vt();
      return;
    }
    ze = !1, Oe = !1, be();
  }), Qe.onWorkerEvent("parseSheet", ({ sessionId: a, sheet: s, sheetData: u }) => {
    a !== vr || s !== ce() || Ji(u);
  }), Qe.onWorkerEvent("parseError", ({ sessionId: a, startRow: s, message: u, code: w }) => {
    if (w === "encrypted" || w === "invalid-password") {
      Jo(w, w === "invalid-password" ? A.error("spreadsheet.password.invalid") : void 0);
      return;
    }
    if (w === "unsupported-encryption") {
      yr("spreadsheet.password.unsupported");
      return;
    }
    if (Me) {
      Me = !1, yr("spreadsheet.password.decryptFailed", "read-failed");
      return;
    }
    pe?.(), pe = null, !(a && a !== vr) && (Ee.cancel("failed"), ze = !1, Oe = !1, typeof s == "number" ? (b.loadingWindows.delete(s), st(), b.active && (on(b.rows, b.totalRows, s, Ke.Placeholder, b.windowSize), x?.draw())) : (b.loadingWindows.clear(), st()), ie = u ? new Error(u) : A.error("spreadsheet.error.parseFailed"), me = ie.message, be());
  }), Qe.onWorkerError((a) => {
    Ee.cancel("failed"), pe?.(), pe = null, ze = !1, Oe = !1, ie = a.message ? new Error(a.message) : A.error("spreadsheet.error.workerFailed"), me = ie.message, be();
  }), ($ = o?.registerExportAdapter) === null || $ === void 0 || $.call(o, {
    print: !1,
    exportHtml: !1
  }), (V = o?.registerThumbnailAdapter) === null || V === void 0 || V.call(o, {
    beforeCapture: async ({ signal: a }) => {
      for (; !Ve && !me && !fe; ) {
        if (a?.aborted)
          throw a.reason;
        await new Promise((s) => {
          const u = pt(t);
          u ? u.setTimeout(s, 16) : setTimeout(s, 16);
        });
      }
      if (me)
        throw ie || new Error(me);
    },
    getTarget: () => L
  }), br();
  const Qo = ((W = pt(t)) === null || W === void 0 ? void 0 : W.ResizeObserver) || (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
  return Qo && (wt = new Qo(() => {
    bt && cancelAnimationFrame(bt), bt = requestAnimationFrame(() => {
      bt = 0, et.enqueue(b.autoHeightCells.keys()), ct();
    });
  }), wt.observe(N)), be(), Zo(), {
    $el: j,
    unmount() {
      var a, s;
      fe = !0, E.close(), et.destroy(), Xe.destroy(), Ee.cancel("disposed"), oa(), ca(j), Wr.dispose(), Bt(), P.removeEventListener("dblclick", Ro, !0), X.removeEventListener("click", To), ae.removeEventListener("click", Bt), S.removeEventListener("keydown", Lo), bt && cancelAnimationFrame(bt), xt && cancelAnimationFrame(xt), Bo(), wt?.disconnect(), wt = null, je = null, zt.forEach(({ reject: u }) => {
        u(new Error("Spreadsheet renderer was unmounted before search completed."));
      }), zt.clear(), pe?.(), pe = null, ha(j), ua(j), Qe.destroy(), x?.destroy(), x = null, (a = o?.registerExportAdapter) === null || a === void 0 || a.call(o, null), (s = o?.registerThumbnailAdapter) === null || s === void 0 || s.call(o, null);
    }
  };
}, Ol = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ml,
  enableEVirtTableShadowEventTargeting: fi,
  resolveEVirtTableConstructor: pi,
  resolveEVirtTableStyleText: vi,
  scopeEVirtTableStyleText: wi
}, Symbol.toStringTag, { value: "Module" }));
export {
  Jt as E,
  Nl as M,
  Kt as O,
  rr as R,
  xa as a,
  Fl as b,
  Rl as c,
  Ol as d,
  Ps as e,
  Hl as g,
  Ll as r,
  Tl as s,
  H as t
};
