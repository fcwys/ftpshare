import { B as An, b as Ln, F as En, S as Un, k as In, T as Hn, n as y, u as St, g as jt, a as Wn, R as ft, o as On, v as Nn, L as zt, V as Pn, h as Bn, A as Vn, M as ae, N as Qe, Q as zn, X as tn, Z as en, a0 as nn, a1 as Zn, a2 as ie } from "./engine-Cqwba5Lg.js";
import { f as Gn, t as Rn, r as jn, A as Xn, H as He } from "./linear-C3v5RQBr-CTGWCL-c.js";
import { a as qn } from "./init-Duxce5aI-BbrMxh3X.js";
function Jn(t, e) {
  let n;
  if (e === void 0)
    for (const r of t) r != null && (n < r || n === void 0 && r >= r) && (n = r);
  else {
    let r = -1;
    for (let i of t) (i = e(i, ++r, t)) != null && (n < i || n === void 0 && i >= i) && (n = i);
  }
  return n;
}
function Kn(t, e) {
  let n;
  if (e === void 0)
    for (const r of t) r != null && (n > r || n === void 0 && r >= r) && (n = r);
  else {
    let r = -1;
    for (let i of t) (i = e(i, ++r, t)) != null && (n > i || n === void 0 && i >= i) && (n = i);
  }
  return n;
}
function Qn(t) {
  return t;
}
var qt = 1, oe = 2, pe = 3, Xt = 4, We = 1e-6;
function tr(t) {
  return "translate(" + t + ",0)";
}
function er(t) {
  return "translate(0," + t + ")";
}
function nr(t) {
  return (e) => +t(e);
}
function rr(t, e) {
  return e = Math.max(0, t.bandwidth() - e * 2) / 2, t.round() && (e = Math.round(e)), (n) => +t(n) + e;
}
function ir() {
  return !this.__axis;
}
function rn(t, e) {
  var n = [], r = null, i = null, s = 6, c = 6, C = 3, w = typeof window < "u" && window.devicePixelRatio > 1 ? 0 : 0.5, v = t === qt || t === Xt ? -1 : 1, M = t === Xt || t === oe ? "x" : "y", A = t === qt || t === pe ? tr : er;
  function D(p) {
    var V = r ?? (e.ticks ? e.ticks.apply(e, n) : e.domain()), J = i ?? (e.tickFormat ? e.tickFormat.apply(e, n) : Qn), L = Math.max(s, 0) + C, F = e.range(), E = +F[0] + w, I = +F[F.length - 1] + w, U = (e.bandwidth ? rr : nr)(e.copy(), w), K = p.selection ? p.selection() : p, _ = K.selectAll(".domain").data([null]), Y = K.selectAll(".tick").data(V, e).order(), x = Y.exit(), k = Y.enter().append("g").attr("class", "tick"), m = Y.select("line"), T = Y.select("text");
    _ = _.merge(_.enter().insert("path", ".tick").attr("class", "domain").attr("stroke", "currentColor")), Y = Y.merge(k), m = m.merge(k.append("line").attr("stroke", "currentColor").attr(M + "2", v * s)), T = T.merge(k.append("text").attr("fill", "currentColor").attr(M, v * L).attr("dy", t === qt ? "0em" : t === pe ? "0.71em" : "0.32em")), p !== K && (_ = _.transition(p), Y = Y.transition(p), m = m.transition(p), T = T.transition(p), x = x.transition(p).attr("opacity", We).attr("transform", function(a) {
      return isFinite(a = U(a)) ? A(a + w) : this.getAttribute("transform");
    }), k.attr("opacity", We).attr("transform", function(a) {
      var f = this.parentNode.__axis;
      return A((f && isFinite(f = f(a)) ? f : U(a)) + w);
    })), x.remove(), _.attr("d", t === Xt || t === oe ? c ? "M" + v * c + "," + E + "H" + w + "V" + I + "H" + v * c : "M" + w + "," + E + "V" + I : c ? "M" + E + "," + v * c + "V" + w + "H" + I + "V" + v * c : "M" + E + "," + w + "H" + I), Y.attr("opacity", 1).attr("transform", function(a) {
      return A(U(a) + w);
    }), m.attr(M + "2", v * s), T.attr(M, v * L).text(J), K.filter(ir).attr("fill", "none").attr("font-size", 10).attr("font-family", "sans-serif").attr("text-anchor", t === oe ? "start" : t === Xt ? "end" : "middle"), K.each(function() {
      this.__axis = U;
    });
  }
  return D.scale = function(p) {
    return arguments.length ? (e = p, D) : e;
  }, D.ticks = function() {
    return n = Array.from(arguments), D;
  }, D.tickArguments = function(p) {
    return arguments.length ? (n = p == null ? [] : Array.from(p), D) : n.slice();
  }, D.tickValues = function(p) {
    return arguments.length ? (r = p == null ? null : Array.from(p), D) : r && r.slice();
  }, D.tickFormat = function(p) {
    return arguments.length ? (i = p, D) : i;
  }, D.tickSize = function(p) {
    return arguments.length ? (s = c = +p, D) : s;
  }, D.tickSizeInner = function(p) {
    return arguments.length ? (s = +p, D) : s;
  }, D.tickSizeOuter = function(p) {
    return arguments.length ? (c = +p, D) : c;
  }, D.tickPadding = function(p) {
    return arguments.length ? (C = +p, D) : C;
  }, D.offset = function(p) {
    return arguments.length ? (w = +p, D) : w;
  }, D;
}
function sr(t) {
  return rn(qt, t);
}
function ar(t) {
  return rn(pe, t);
}
var or = Math.PI / 180, cr = 180 / Math.PI, Qt = 18, sn = 0.96422, an = 1, on = 0.82521, cn = 4 / 29, Yt = 6 / 29, un = 3 * Yt * Yt, ur = Yt * Yt * Yt;
function ln(t) {
  if (t instanceof lt) return new lt(t.l, t.a, t.b, t.opacity);
  if (t instanceof gt) return dn(t);
  t instanceof Qe || (t = zn(t));
  var e = de(t.r), n = de(t.g), r = de(t.b), i = ce((0.2225045 * e + 0.7168786 * n + 0.0606169 * r) / an), s, c;
  return e === n && n === r ? s = c = i : (s = ce((0.4360747 * e + 0.3850649 * n + 0.1430804 * r) / sn), c = ce((0.0139322 * e + 0.0971045 * n + 0.7141733 * r) / on)), new lt(116 * i - 16, 500 * (s - i), 200 * (i - c), t.opacity);
}
function lr(t, e, n, r) {
  return arguments.length === 1 ? ln(t) : new lt(t, e, n, r ?? 1);
}
function lt(t, e, n, r) {
  this.l = +t, this.a = +e, this.b = +n, this.opacity = +r;
}
tn(lt, lr, en(nn, {
  brighter(t) {
    return new lt(this.l + Qt * (t ?? 1), this.a, this.b, this.opacity);
  },
  darker(t) {
    return new lt(this.l - Qt * (t ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var t = (this.l + 16) / 116, e = isNaN(this.a) ? t : t + this.a / 500, n = isNaN(this.b) ? t : t - this.b / 200;
    return e = sn * ue(e), t = an * ue(t), n = on * ue(n), new Qe(le(3.1338561 * e - 1.6168667 * t - 0.4906146 * n), le(-0.9787684 * e + 1.9161415 * t + 0.033454 * n), le(0.0719453 * e - 0.2289914 * t + 1.4052427 * n), this.opacity);
  }
}));
function ce(t) {
  return t > ur ? Math.pow(t, 1 / 3) : t / un + cn;
}
function ue(t) {
  return t > Yt ? t * t * t : un * (t - cn);
}
function le(t) {
  return 255 * (t <= 31308e-7 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055);
}
function de(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function dr(t) {
  if (t instanceof gt) return new gt(t.h, t.c, t.l, t.opacity);
  if (t instanceof lt || (t = ln(t)), t.a === 0 && t.b === 0) return new gt(NaN, 0 < t.l && t.l < 100 ? 0 : NaN, t.l, t.opacity);
  var e = Math.atan2(t.b, t.a) * cr;
  return new gt(e < 0 ? e + 360 : e, Math.sqrt(t.a * t.a + t.b * t.b), t.l, t.opacity);
}
function Te(t, e, n, r) {
  return arguments.length === 1 ? dr(t) : new gt(t, e, n, r ?? 1);
}
function gt(t, e, n, r) {
  this.h = +t, this.c = +e, this.l = +n, this.opacity = +r;
}
function dn(t) {
  if (isNaN(t.h)) return new lt(t.l, 0, 0, t.opacity);
  var e = t.h * or;
  return new lt(t.l, Math.cos(e) * t.c, Math.sin(e) * t.c, t.opacity);
}
tn(gt, Te, en(nn, {
  brighter(t) {
    return new gt(this.h, this.c, this.l + Qt * (t ?? 1), this.opacity);
  },
  darker(t) {
    return new gt(this.h, this.c, this.l - Qt * (t ?? 1), this.opacity);
  },
  rgb() {
    return dn(this).rgb();
  }
}));
function hr(t) {
  return function(e, n) {
    var r = t((e = Te(e)).h, (n = Te(n)).h), i = ae(e.c, n.c), s = ae(e.l, n.l), c = ae(e.opacity, n.opacity);
    return function(C) {
      return e.h = r(C), e.c = i(C), e.l = s(C), e.opacity = c(C), e + "";
    };
  };
}
var fr = hr(Zn);
function gr(t, e) {
  t = t.slice();
  var n = 0, r = t.length - 1, i = t[n], s = t[r], c;
  return s < i && (c = n, n = r, r = c, c = i, i = s, s = c), t[n] = e.floor(i), t[r] = e.ceil(s), t;
}
var he = /* @__PURE__ */ new Date(), fe = /* @__PURE__ */ new Date();
function et(t, e, n, r) {
  function i(s) {
    return t(s = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+s)), s;
  }
  return i.floor = (s) => (t(s = /* @__PURE__ */ new Date(+s)), s), i.ceil = (s) => (t(s = /* @__PURE__ */ new Date(s - 1)), e(s, 1), t(s), s), i.round = (s) => {
    const c = i(s), C = i.ceil(s);
    return s - c < C - s ? c : C;
  }, i.offset = (s, c) => (e(s = /* @__PURE__ */ new Date(+s), c == null ? 1 : Math.floor(c)), s), i.range = (s, c, C) => {
    const w = [];
    if (s = i.ceil(s), C = C == null ? 1 : Math.floor(C), !(s < c) || !(C > 0)) return w;
    let v;
    do
      w.push(v = /* @__PURE__ */ new Date(+s)), e(s, C), t(s);
    while (v < s && s < c);
    return w;
  }, i.filter = (s) => et((c) => {
    if (c >= c) for (; t(c), !s(c); ) c.setTime(c - 1);
  }, (c, C) => {
    if (c >= c)
      if (C < 0) for (; ++C <= 0; ) for (; e(c, -1), !s(c); ) ;
      else for (; --C >= 0; ) for (; e(c, 1), !s(c); ) ;
  }), n && (i.count = (s, c) => (he.setTime(+s), fe.setTime(+c), t(he), t(fe), Math.floor(n(he, fe))), i.every = (s) => (s = Math.floor(s), !isFinite(s) || !(s > 0) ? null : s > 1 ? i.filter(r ? (c) => r(c) % s === 0 : (c) => i.count(0, c) % s === 0) : i)), i;
}
var At = et(() => {
}, (t, e) => {
  t.setTime(+t + e);
}, (t, e) => e - t);
At.every = (t) => (t = Math.floor(t), !isFinite(t) || !(t > 0) ? null : t > 1 ? et((e) => {
  e.setTime(Math.floor(e / t) * t);
}, (e, n) => {
  e.setTime(+e + n * t);
}, (e, n) => (n - e) / t) : At);
At.range;
var yt = 1e3, ct = yt * 60, mt = ct * 60, kt = mt * 24, Me = kt * 7, Oe = kt * 30, ge = kt * 365, vt = et((t) => {
  t.setTime(t - t.getMilliseconds());
}, (t, e) => {
  t.setTime(+t + e * yt);
}, (t, e) => (e - t) / yt, (t) => t.getUTCSeconds());
vt.range;
var Nt = et((t) => {
  t.setTime(t - t.getMilliseconds() - t.getSeconds() * yt);
}, (t, e) => {
  t.setTime(+t + e * ct);
}, (t, e) => (e - t) / ct, (t) => t.getMinutes());
Nt.range;
var yr = et((t) => {
  t.setUTCSeconds(0, 0);
}, (t, e) => {
  t.setTime(+t + e * ct);
}, (t, e) => (e - t) / ct, (t) => t.getUTCMinutes());
yr.range;
var Pt = et((t) => {
  t.setTime(t - t.getMilliseconds() - t.getSeconds() * yt - t.getMinutes() * ct);
}, (t, e) => {
  t.setTime(+t + e * mt);
}, (t, e) => (e - t) / mt, (t) => t.getHours());
Pt.range;
var mr = et((t) => {
  t.setUTCMinutes(0, 0, 0);
}, (t, e) => {
  t.setTime(+t + e * mt);
}, (t, e) => (e - t) / mt, (t) => t.getUTCHours());
mr.range;
var xt = et((t) => t.setHours(0, 0, 0, 0), (t, e) => t.setDate(t.getDate() + e), (t, e) => (e - t - (e.getTimezoneOffset() - t.getTimezoneOffset()) * ct) / kt, (t) => t.getDate() - 1);
xt.range;
var De = et((t) => {
  t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCDate(t.getUTCDate() + e);
}, (t, e) => (e - t) / kt, (t) => t.getUTCDate() - 1);
De.range;
var kr = et((t) => {
  t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCDate(t.getUTCDate() + e);
}, (t, e) => (e - t) / kt, (t) => Math.floor(t / kt));
kr.range;
function Mt(t) {
  return et((e) => {
    e.setDate(e.getDate() - (e.getDay() + 7 - t) % 7), e.setHours(0, 0, 0, 0);
  }, (e, n) => {
    e.setDate(e.getDate() + n * 7);
  }, (e, n) => (n - e - (n.getTimezoneOffset() - e.getTimezoneOffset()) * ct) / Me);
}
var Zt = Mt(0), Bt = Mt(1), hn = Mt(2), fn = Mt(3), bt = Mt(4), gn = Mt(5), yn = Mt(6);
Zt.range;
Bt.range;
hn.range;
fn.range;
bt.range;
gn.range;
yn.range;
function Dt(t) {
  return et((e) => {
    e.setUTCDate(e.getUTCDate() - (e.getUTCDay() + 7 - t) % 7), e.setUTCHours(0, 0, 0, 0);
  }, (e, n) => {
    e.setUTCDate(e.getUTCDate() + n * 7);
  }, (e, n) => (n - e) / Me);
}
var mn = Dt(0), te = Dt(1), pr = Dt(2), Tr = Dt(3), Lt = Dt(4), vr = Dt(5), xr = Dt(6);
mn.range;
te.range;
pr.range;
Tr.range;
Lt.range;
vr.range;
xr.range;
var Vt = et((t) => {
  t.setDate(1), t.setHours(0, 0, 0, 0);
}, (t, e) => {
  t.setMonth(t.getMonth() + e);
}, (t, e) => e.getMonth() - t.getMonth() + (e.getFullYear() - t.getFullYear()) * 12, (t) => t.getMonth());
Vt.range;
var br = et((t) => {
  t.setUTCDate(1), t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCMonth(t.getUTCMonth() + e);
}, (t, e) => e.getUTCMonth() - t.getUTCMonth() + (e.getUTCFullYear() - t.getUTCFullYear()) * 12, (t) => t.getUTCMonth());
br.range;
var pt = et((t) => {
  t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, e) => {
  t.setFullYear(t.getFullYear() + e);
}, (t, e) => e.getFullYear() - t.getFullYear(), (t) => t.getFullYear());
pt.every = (t) => !isFinite(t = Math.floor(t)) || !(t > 0) ? null : et((e) => {
  e.setFullYear(Math.floor(e.getFullYear() / t) * t), e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, n) => {
  e.setFullYear(e.getFullYear() + n * t);
});
pt.range;
var wt = et((t) => {
  t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCFullYear(t.getUTCFullYear() + e);
}, (t, e) => e.getUTCFullYear() - t.getUTCFullYear(), (t) => t.getUTCFullYear());
wt.every = (t) => !isFinite(t = Math.floor(t)) || !(t > 0) ? null : et((e) => {
  e.setUTCFullYear(Math.floor(e.getUTCFullYear() / t) * t), e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, n) => {
  e.setUTCFullYear(e.getUTCFullYear() + n * t);
});
wt.range;
function wr(t, e, n, r, i, s) {
  const c = [
    [
      vt,
      1,
      yt
    ],
    [
      vt,
      5,
      5 * yt
    ],
    [
      vt,
      15,
      15 * yt
    ],
    [
      vt,
      30,
      30 * yt
    ],
    [
      s,
      1,
      ct
    ],
    [
      s,
      5,
      5 * ct
    ],
    [
      s,
      15,
      15 * ct
    ],
    [
      s,
      30,
      30 * ct
    ],
    [
      i,
      1,
      mt
    ],
    [
      i,
      3,
      3 * mt
    ],
    [
      i,
      6,
      6 * mt
    ],
    [
      i,
      12,
      12 * mt
    ],
    [
      r,
      1,
      kt
    ],
    [
      r,
      2,
      2 * kt
    ],
    [
      n,
      1,
      Me
    ],
    [
      e,
      1,
      Oe
    ],
    [
      e,
      3,
      3 * Oe
    ],
    [
      t,
      1,
      ge
    ]
  ];
  function C(v, M, A) {
    const D = M < v;
    D && ([v, M] = [M, v]);
    const p = A && typeof A.range == "function" ? A : w(v, M, A), V = p ? p.range(v, +M + 1) : [];
    return D ? V.reverse() : V;
  }
  function w(v, M, A) {
    const D = Math.abs(M - v) / A, p = Xn(([, , L]) => L).right(c, D);
    if (p === c.length) return t.every(He(v / ge, M / ge, A));
    if (p === 0) return At.every(Math.max(He(v, M, A), 1));
    const [V, J] = c[D / c[p - 1][2] < c[p][2] / D ? p - 1 : p];
    return V.every(J);
  }
  return [C, w];
}
var [Mr, Dr] = wr(pt, Vt, Zt, xt, Pt, Nt);
function ye(t) {
  if (0 <= t.y && t.y < 100) {
    var e = new Date(-1, t.m, t.d, t.H, t.M, t.S, t.L);
    return e.setFullYear(t.y), e;
  }
  return new Date(t.y, t.m, t.d, t.H, t.M, t.S, t.L);
}
function me(t) {
  if (0 <= t.y && t.y < 100) {
    var e = new Date(Date.UTC(-1, t.m, t.d, t.H, t.M, t.S, t.L));
    return e.setUTCFullYear(t.y), e;
  }
  return new Date(Date.UTC(t.y, t.m, t.d, t.H, t.M, t.S, t.L));
}
function Ht(t, e, n) {
  return {
    y: t,
    m: e,
    d: n,
    H: 0,
    M: 0,
    S: 0,
    L: 0
  };
}
function Cr(t) {
  var e = t.dateTime, n = t.date, r = t.time, i = t.periods, s = t.days, c = t.shortDays, C = t.months, w = t.shortMonths, v = Wt(i), M = Ot(i), A = Wt(s), D = Ot(s), p = Wt(c), V = Ot(c), J = Wt(C), L = Ot(C), F = Wt(w), E = Ot(w), I = {
    a: o,
    A: z,
    b: u,
    B: O,
    c: null,
    d: Ze,
    e: Ze,
    f: Xr,
    g: si,
    G: oi,
    H: Gr,
    I: Rr,
    j: jr,
    L: kn,
    m: qr,
    M: Jr,
    p: h,
    q: S,
    Q: je,
    s: Xe,
    S: Kr,
    u: Qr,
    U: ti,
    V: ei,
    w: ni,
    W: ri,
    x: null,
    X: null,
    y: ii,
    Y: ai,
    Z: ci,
    "%": Re
  }, U = {
    a: H,
    A: N,
    b: j,
    B,
    c: null,
    d: Ge,
    e: Ge,
    f: hi,
    g: bi,
    G: Mi,
    H: ui,
    I: li,
    j: di,
    L: Tn,
    m: fi,
    M: gi,
    p: R,
    q: dt,
    Q: je,
    s: Xe,
    S: yi,
    u: mi,
    U: ki,
    V: pi,
    w: Ti,
    W: vi,
    x: null,
    X: null,
    y: xi,
    Y: wi,
    Z: Di,
    "%": Re
  }, K = {
    a: m,
    A: T,
    b: a,
    B: f,
    c: l,
    d: Ve,
    e: Ve,
    f: Br,
    g: Be,
    G: Pe,
    H: ze,
    I: ze,
    j: Wr,
    L: Pr,
    m: Hr,
    M: Or,
    p: k,
    q: Ir,
    Q: zr,
    s: Zr,
    S: Nr,
    u: Fr,
    U: Ar,
    V: Lr,
    w: Yr,
    W: Er,
    x: d,
    X: $,
    y: Be,
    Y: Pe,
    Z: Ur,
    "%": Vr
  };
  I.x = _(n, I), I.X = _(r, I), I.c = _(e, I), U.x = _(n, U), U.X = _(r, U), U.c = _(e, U);
  function _(b, W) {
    return function(P) {
      var g = [], Z = -1, G = 0, Q = b.length, q, it, st;
      for (P instanceof Date || (P = /* @__PURE__ */ new Date(+P)); ++Z < Q; ) b.charCodeAt(Z) === 37 && (g.push(b.slice(G, Z)), (it = Ne[q = b.charAt(++Z)]) != null ? q = b.charAt(++Z) : it = q === "e" ? " " : "0", (st = W[q]) && (q = st(P, it)), g.push(q), G = Z + 1);
      return g.push(b.slice(G, Z)), g.join("");
    };
  }
  function Y(b, W) {
    return function(P) {
      var g = Ht(1900, void 0, 1), Z = x(g, b, P += "", 0), G, Q;
      if (Z != P.length) return null;
      if ("Q" in g) return new Date(g.Q);
      if ("s" in g) return new Date(g.s * 1e3 + ("L" in g ? g.L : 0));
      if (W && !("Z" in g) && (g.Z = 0), "p" in g && (g.H = g.H % 12 + g.p * 12), g.m === void 0 && (g.m = "q" in g ? g.q : 0), "V" in g) {
        if (g.V < 1 || g.V > 53) return null;
        "w" in g || (g.w = 1), "Z" in g ? (G = me(Ht(g.y, 0, 1)), Q = G.getUTCDay(), G = Q > 4 || Q === 0 ? te.ceil(G) : te(G), G = De.offset(G, (g.V - 1) * 7), g.y = G.getUTCFullYear(), g.m = G.getUTCMonth(), g.d = G.getUTCDate() + (g.w + 6) % 7) : (G = ye(Ht(g.y, 0, 1)), Q = G.getDay(), G = Q > 4 || Q === 0 ? Bt.ceil(G) : Bt(G), G = xt.offset(G, (g.V - 1) * 7), g.y = G.getFullYear(), g.m = G.getMonth(), g.d = G.getDate() + (g.w + 6) % 7);
      } else ("W" in g || "U" in g) && ("w" in g || (g.w = "u" in g ? g.u % 7 : "W" in g ? 1 : 0), Q = "Z" in g ? me(Ht(g.y, 0, 1)).getUTCDay() : ye(Ht(g.y, 0, 1)).getDay(), g.m = 0, g.d = "W" in g ? (g.w + 6) % 7 + g.W * 7 - (Q + 5) % 7 : g.w + g.U * 7 - (Q + 6) % 7);
      return "Z" in g ? (g.H += g.Z / 100 | 0, g.M += g.Z % 100, me(g)) : ye(g);
    };
  }
  function x(b, W, P, g) {
    for (var Z = 0, G = W.length, Q = P.length, q, it; Z < G; ) {
      if (g >= Q) return -1;
      if (q = W.charCodeAt(Z++), q === 37) {
        if (q = W.charAt(Z++), it = K[q in Ne ? W.charAt(Z++) : q], !it || (g = it(b, P, g)) < 0) return -1;
      } else if (q != P.charCodeAt(g++)) return -1;
    }
    return g;
  }
  function k(b, W, P) {
    var g = v.exec(W.slice(P));
    return g ? (b.p = M.get(g[0].toLowerCase()), P + g[0].length) : -1;
  }
  function m(b, W, P) {
    var g = p.exec(W.slice(P));
    return g ? (b.w = V.get(g[0].toLowerCase()), P + g[0].length) : -1;
  }
  function T(b, W, P) {
    var g = A.exec(W.slice(P));
    return g ? (b.w = D.get(g[0].toLowerCase()), P + g[0].length) : -1;
  }
  function a(b, W, P) {
    var g = F.exec(W.slice(P));
    return g ? (b.m = E.get(g[0].toLowerCase()), P + g[0].length) : -1;
  }
  function f(b, W, P) {
    var g = J.exec(W.slice(P));
    return g ? (b.m = L.get(g[0].toLowerCase()), P + g[0].length) : -1;
  }
  function l(b, W, P) {
    return x(b, e, W, P);
  }
  function d(b, W, P) {
    return x(b, n, W, P);
  }
  function $(b, W, P) {
    return x(b, r, W, P);
  }
  function o(b) {
    return c[b.getDay()];
  }
  function z(b) {
    return s[b.getDay()];
  }
  function u(b) {
    return w[b.getMonth()];
  }
  function O(b) {
    return C[b.getMonth()];
  }
  function h(b) {
    return i[+(b.getHours() >= 12)];
  }
  function S(b) {
    return 1 + ~~(b.getMonth() / 3);
  }
  function H(b) {
    return c[b.getUTCDay()];
  }
  function N(b) {
    return s[b.getUTCDay()];
  }
  function j(b) {
    return w[b.getUTCMonth()];
  }
  function B(b) {
    return C[b.getUTCMonth()];
  }
  function R(b) {
    return i[+(b.getUTCHours() >= 12)];
  }
  function dt(b) {
    return 1 + ~~(b.getUTCMonth() / 3);
  }
  return {
    format: function(b) {
      var W = _(b += "", I);
      return W.toString = function() {
        return b;
      }, W;
    },
    parse: function(b) {
      var W = Y(b += "", !1);
      return W.toString = function() {
        return b;
      }, W;
    },
    utcFormat: function(b) {
      var W = _(b += "", U);
      return W.toString = function() {
        return b;
      }, W;
    },
    utcParse: function(b) {
      var W = Y(b += "", !0);
      return W.toString = function() {
        return b;
      }, W;
    }
  };
}
var Ne = {
  "-": "",
  _: " ",
  0: "0"
}, nt = /^\s*\d+/, $r = /^%/, _r = /[\\^$*+?|[\]().{}]/g;
function X(t, e, n) {
  var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", s = i.length;
  return r + (s < n ? new Array(n - s + 1).join(e) + i : i);
}
function Sr(t) {
  return t.replace(_r, "\\$&");
}
function Wt(t) {
  return new RegExp("^(?:" + t.map(Sr).join("|") + ")", "i");
}
function Ot(t) {
  return new Map(t.map((e, n) => [e.toLowerCase(), n]));
}
function Yr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 1));
  return r ? (t.w = +r[0], n + r[0].length) : -1;
}
function Fr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 1));
  return r ? (t.u = +r[0], n + r[0].length) : -1;
}
function Ar(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.U = +r[0], n + r[0].length) : -1;
}
function Lr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.V = +r[0], n + r[0].length) : -1;
}
function Er(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.W = +r[0], n + r[0].length) : -1;
}
function Pe(t, e, n) {
  var r = nt.exec(e.slice(n, n + 4));
  return r ? (t.y = +r[0], n + r[0].length) : -1;
}
function Be(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), n + r[0].length) : -1;
}
function Ur(t, e, n) {
  var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(e.slice(n, n + 6));
  return r ? (t.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), n + r[0].length) : -1;
}
function Ir(t, e, n) {
  var r = nt.exec(e.slice(n, n + 1));
  return r ? (t.q = r[0] * 3 - 3, n + r[0].length) : -1;
}
function Hr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
}
function Ve(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.d = +r[0], n + r[0].length) : -1;
}
function Wr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 3));
  return r ? (t.m = 0, t.d = +r[0], n + r[0].length) : -1;
}
function ze(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.H = +r[0], n + r[0].length) : -1;
}
function Or(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.M = +r[0], n + r[0].length) : -1;
}
function Nr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 2));
  return r ? (t.S = +r[0], n + r[0].length) : -1;
}
function Pr(t, e, n) {
  var r = nt.exec(e.slice(n, n + 3));
  return r ? (t.L = +r[0], n + r[0].length) : -1;
}
function Br(t, e, n) {
  var r = nt.exec(e.slice(n, n + 6));
  return r ? (t.L = Math.floor(r[0] / 1e3), n + r[0].length) : -1;
}
function Vr(t, e, n) {
  var r = $r.exec(e.slice(n, n + 1));
  return r ? n + r[0].length : -1;
}
function zr(t, e, n) {
  var r = nt.exec(e.slice(n));
  return r ? (t.Q = +r[0], n + r[0].length) : -1;
}
function Zr(t, e, n) {
  var r = nt.exec(e.slice(n));
  return r ? (t.s = +r[0], n + r[0].length) : -1;
}
function Ze(t, e) {
  return X(t.getDate(), e, 2);
}
function Gr(t, e) {
  return X(t.getHours(), e, 2);
}
function Rr(t, e) {
  return X(t.getHours() % 12 || 12, e, 2);
}
function jr(t, e) {
  return X(1 + xt.count(pt(t), t), e, 3);
}
function kn(t, e) {
  return X(t.getMilliseconds(), e, 3);
}
function Xr(t, e) {
  return kn(t, e) + "000";
}
function qr(t, e) {
  return X(t.getMonth() + 1, e, 2);
}
function Jr(t, e) {
  return X(t.getMinutes(), e, 2);
}
function Kr(t, e) {
  return X(t.getSeconds(), e, 2);
}
function Qr(t) {
  var e = t.getDay();
  return e === 0 ? 7 : e;
}
function ti(t, e) {
  return X(Zt.count(pt(t) - 1, t), e, 2);
}
function pn(t) {
  var e = t.getDay();
  return e >= 4 || e === 0 ? bt(t) : bt.ceil(t);
}
function ei(t, e) {
  return t = pn(t), X(bt.count(pt(t), t) + (pt(t).getDay() === 4), e, 2);
}
function ni(t) {
  return t.getDay();
}
function ri(t, e) {
  return X(Bt.count(pt(t) - 1, t), e, 2);
}
function ii(t, e) {
  return X(t.getFullYear() % 100, e, 2);
}
function si(t, e) {
  return t = pn(t), X(t.getFullYear() % 100, e, 2);
}
function ai(t, e) {
  return X(t.getFullYear() % 1e4, e, 4);
}
function oi(t, e) {
  var n = t.getDay();
  return t = n >= 4 || n === 0 ? bt(t) : bt.ceil(t), X(t.getFullYear() % 1e4, e, 4);
}
function ci(t) {
  var e = t.getTimezoneOffset();
  return (e > 0 ? "-" : (e *= -1, "+")) + X(e / 60 | 0, "0", 2) + X(e % 60, "0", 2);
}
function Ge(t, e) {
  return X(t.getUTCDate(), e, 2);
}
function ui(t, e) {
  return X(t.getUTCHours(), e, 2);
}
function li(t, e) {
  return X(t.getUTCHours() % 12 || 12, e, 2);
}
function di(t, e) {
  return X(1 + De.count(wt(t), t), e, 3);
}
function Tn(t, e) {
  return X(t.getUTCMilliseconds(), e, 3);
}
function hi(t, e) {
  return Tn(t, e) + "000";
}
function fi(t, e) {
  return X(t.getUTCMonth() + 1, e, 2);
}
function gi(t, e) {
  return X(t.getUTCMinutes(), e, 2);
}
function yi(t, e) {
  return X(t.getUTCSeconds(), e, 2);
}
function mi(t) {
  var e = t.getUTCDay();
  return e === 0 ? 7 : e;
}
function ki(t, e) {
  return X(mn.count(wt(t) - 1, t), e, 2);
}
function vn(t) {
  var e = t.getUTCDay();
  return e >= 4 || e === 0 ? Lt(t) : Lt.ceil(t);
}
function pi(t, e) {
  return t = vn(t), X(Lt.count(wt(t), t) + (wt(t).getUTCDay() === 4), e, 2);
}
function Ti(t) {
  return t.getUTCDay();
}
function vi(t, e) {
  return X(te.count(wt(t) - 1, t), e, 2);
}
function xi(t, e) {
  return X(t.getUTCFullYear() % 100, e, 2);
}
function bi(t, e) {
  return t = vn(t), X(t.getUTCFullYear() % 100, e, 2);
}
function wi(t, e) {
  return X(t.getUTCFullYear() % 1e4, e, 4);
}
function Mi(t, e) {
  var n = t.getUTCDay();
  return t = n >= 4 || n === 0 ? Lt(t) : Lt.ceil(t), X(t.getUTCFullYear() % 1e4, e, 4);
}
function Di() {
  return "+0000";
}
function Re() {
  return "%";
}
function je(t) {
  return +t;
}
function Xe(t) {
  return Math.floor(+t / 1e3);
}
var $t, ee;
Ci({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ],
  shortDays: [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat"
  ],
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ],
  shortMonths: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ]
});
function Ci(t) {
  return $t = Cr(t), ee = $t.format, $t.parse, $t.utcFormat, $t.utcParse, $t;
}
function $i(t) {
  return new Date(t);
}
function _i(t) {
  return t instanceof Date ? +t : +/* @__PURE__ */ new Date(+t);
}
function xn(t, e, n, r, i, s, c, C, w, v) {
  var M = Rn(), A = M.invert, D = M.domain, p = v(".%L"), V = v(":%S"), J = v("%I:%M"), L = v("%I %p"), F = v("%a %d"), E = v("%b %d"), I = v("%B"), U = v("%Y");
  function K(_) {
    return (w(_) < _ ? p : C(_) < _ ? V : c(_) < _ ? J : s(_) < _ ? L : r(_) < _ ? i(_) < _ ? F : E : n(_) < _ ? I : U)(_);
  }
  return M.invert = function(_) {
    return new Date(A(_));
  }, M.domain = function(_) {
    return arguments.length ? D(Array.from(_, _i)) : D().map($i);
  }, M.ticks = function(_) {
    var Y = D();
    return t(Y[0], Y[Y.length - 1], _ ?? 10);
  }, M.tickFormat = function(_, Y) {
    return Y == null ? K : v(Y);
  }, M.nice = function(_) {
    var Y = D();
    return (!_ || typeof _.range != "function") && (_ = e(Y[0], Y[Y.length - 1], _ ?? 10)), _ ? D(gr(Y, _)) : M;
  }, M.copy = function() {
    return jn(M, xn(t, e, n, r, i, s, c, C, w, v));
  }, M;
}
function Si() {
  return qn.apply(xn(Mr, Dr, pt, Vt, Zt, xt, Pt, Nt, vt, ee).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
var Yi = /* @__PURE__ */ ie(((t, e, n) => {
  (function(r, i) {
    typeof t == "object" && typeof e < "u" ? e.exports = i() : (r = typeof globalThis < "u" ? globalThis : r || self).dayjs_plugin_isoWeek = i();
  })(n, (function() {
    var r = "day";
    return function(i, s, c) {
      var C = function(M) {
        return M.add(4 - M.isoWeekday(), r);
      }, w = s.prototype;
      w.isoWeekYear = function() {
        return C(this).year();
      }, w.isoWeek = function(M) {
        if (!this.$utils().u(M)) return this.add(7 * (M - this.isoWeek()), r);
        var A, D, p, V, J = C(this), L = (A = this.isoWeekYear(), D = this.$u, p = (D ? c.utc : c)().year(A).startOf("year"), V = 4 - p.isoWeekday(), p.isoWeekday() > 4 && (V += 7), p.add(V, r));
        return J.diff(L, "week") + 1;
      }, w.isoWeekday = function(M) {
        return this.$utils().u(M) ? this.day() || 7 : this.day(this.day() % 7 ? M : M - 7);
      };
      var v = w.startOf;
      w.startOf = function(M, A) {
        var D = this.$utils(), p = !!D.u(A) || A;
        return D.p(M) === "isoweek" ? p ? this.date(this.date() - (this.isoWeekday() - 1)).startOf("day") : this.date(this.date() - 1 - (this.isoWeekday() - 1) + 7).endOf("day") : v.bind(this)(M, A);
      };
    };
  }));
})), Fi = /* @__PURE__ */ ie(((t, e, n) => {
  (function(r, i) {
    typeof t == "object" && typeof e < "u" ? e.exports = i() : (r = typeof globalThis < "u" ? globalThis : r || self).dayjs_plugin_customParseFormat = i();
  })(n, (function() {
    var r = {
      LTS: "h:mm:ss A",
      LT: "h:mm A",
      L: "MM/DD/YYYY",
      LL: "MMMM D, YYYY",
      LLL: "MMMM D, YYYY h:mm A",
      LLLL: "dddd, MMMM D, YYYY h:mm A"
    }, i = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, s = /\d/, c = /\d\d/, C = /\d\d?/, w = /\d*[^-_:/,()\s\d]+/, v = {}, M = function(F) {
      return (F = +F) + (F > 68 ? 1900 : 2e3);
    }, A = function(F) {
      return function(E) {
        this[F] = +E;
      };
    }, D = [/[+-]\d\d:?(\d\d)?|Z/, function(F) {
      (this.zone || (this.zone = {})).offset = (function(E) {
        if (!E || E === "Z") return 0;
        var I = E.match(/([+-]|\d\d)/g), U = 60 * I[1] + (+I[2] || 0);
        return U === 0 ? 0 : I[0] === "+" ? -U : U;
      })(F);
    }], p = function(F) {
      var E = v[F];
      return E && (E.indexOf ? E : E.s.concat(E.f));
    }, V = function(F, E) {
      var I, U = v.meridiem;
      if (U) {
        for (var K = 1; K <= 24; K += 1) if (F.indexOf(U(K, 0, E)) > -1) {
          I = K > 12;
          break;
        }
      } else I = F === (E ? "pm" : "PM");
      return I;
    }, J = {
      A: [w, function(F) {
        this.afternoon = V(F, !1);
      }],
      a: [w, function(F) {
        this.afternoon = V(F, !0);
      }],
      Q: [s, function(F) {
        this.month = 3 * (F - 1) + 1;
      }],
      S: [s, function(F) {
        this.milliseconds = 100 * +F;
      }],
      SS: [c, function(F) {
        this.milliseconds = 10 * +F;
      }],
      SSS: [/\d{3}/, function(F) {
        this.milliseconds = +F;
      }],
      s: [C, A("seconds")],
      ss: [C, A("seconds")],
      m: [C, A("minutes")],
      mm: [C, A("minutes")],
      H: [C, A("hours")],
      h: [C, A("hours")],
      HH: [C, A("hours")],
      hh: [C, A("hours")],
      D: [C, A("day")],
      DD: [c, A("day")],
      Do: [w, function(F) {
        var E = v.ordinal, I = F.match(/\d+/);
        if (this.day = I[0], E) for (var U = 1; U <= 31; U += 1) E(U).replace(/\[|\]/g, "") === F && (this.day = U);
      }],
      w: [C, A("week")],
      ww: [c, A("week")],
      M: [C, A("month")],
      MM: [c, A("month")],
      MMM: [w, function(F) {
        var E = p("months"), I = (p("monthsShort") || E.map((function(U) {
          return U.slice(0, 3);
        }))).indexOf(F) + 1;
        if (I < 1) throw new Error();
        this.month = I % 12 || I;
      }],
      MMMM: [w, function(F) {
        var E = p("months").indexOf(F) + 1;
        if (E < 1) throw new Error();
        this.month = E % 12 || E;
      }],
      Y: [/[+-]?\d+/, A("year")],
      YY: [c, function(F) {
        this.year = M(F);
      }],
      YYYY: [/\d{4}/, A("year")],
      Z: D,
      ZZ: D
    };
    function L(F) {
      for (var E = F, I = v && v.formats, U = (F = E.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, (function(T, a, f) {
        var l = f && f.toUpperCase();
        return a || I[f] || r[f] || I[l].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, (function(d, $, o) {
          return $ || o.slice(1);
        }));
      }))).match(i), K = U.length, _ = 0; _ < K; _ += 1) {
        var Y = U[_], x = J[Y], k = x && x[0], m = x && x[1];
        U[_] = m ? {
          regex: k,
          parser: m
        } : Y.replace(/^\[|\]$/g, "");
      }
      return function(T) {
        for (var a = {}, f = 0, l = 0; f < K; f += 1) {
          var d = U[f];
          if (typeof d == "string") l += d.length;
          else {
            var $ = d.regex, o = d.parser, z = T.slice(l), u = $.exec(z)[0];
            o.call(a, u), T = T.replace(u, "");
          }
        }
        return (function(O) {
          var h = O.afternoon;
          if (h !== void 0) {
            var S = O.hours;
            h ? S < 12 && (O.hours += 12) : S === 12 && (O.hours = 0), delete O.afternoon;
          }
        })(a), a;
      };
    }
    return function(F, E, I) {
      I.p.customParseFormat = !0, F && F.parseTwoDigitYear && (M = F.parseTwoDigitYear);
      var U = E.prototype, K = U.parse;
      U.parse = function(_) {
        var Y = _.date, x = _.utc, k = _.args;
        this.$u = x;
        var m = k[1];
        if (typeof m == "string") {
          var T = k[2] === !0, a = k[3] === !0, f = T || a, l = k[2];
          a && (l = k[2]), v = this.$locale(), !T && l && (v = I.Ls[l]), this.$d = (function(z, u, O, h) {
            try {
              if (["x", "X"].indexOf(u) > -1) return /* @__PURE__ */ new Date((u === "X" ? 1e3 : 1) * z);
              var S = L(u)(z), H = S.year, N = S.month, j = S.day, B = S.hours, R = S.minutes, dt = S.seconds, b = S.milliseconds, W = S.zone, P = S.week, g = /* @__PURE__ */ new Date(), Z = j || (H || N ? 1 : g.getDate()), G = H || g.getFullYear(), Q = 0;
              H && !N || (Q = N > 0 ? N - 1 : g.getMonth());
              var q, it = B || 0, st = R || 0, Tt = dt || 0, at = b || 0;
              return W ? new Date(Date.UTC(G, Q, Z, it, st, Tt, at + 60 * W.offset * 1e3)) : O ? new Date(Date.UTC(G, Q, Z, it, st, Tt, at)) : (q = new Date(G, Q, Z, it, st, Tt, at), P && (q = h(q).week(P).toDate()), q);
            } catch {
              return /* @__PURE__ */ new Date("");
            }
          })(Y, m, x, I), this.init(), l && l !== !0 && (this.$L = this.locale(l).$L), f && Y != this.format(m) && (this.$d = /* @__PURE__ */ new Date("")), v = {};
        } else if (m instanceof Array) for (var d = m.length, $ = 1; $ <= d; $ += 1) {
          k[1] = m[$ - 1];
          var o = I.apply(this, k);
          if (o.isValid()) {
            this.$d = o.$d, this.$L = o.$L, this.init();
            break;
          }
          $ === d && (this.$d = /* @__PURE__ */ new Date(""));
        }
        else K.call(this, _);
      };
    };
  }));
})), Ai = /* @__PURE__ */ ie(((t, e, n) => {
  (function(r, i) {
    typeof t == "object" && typeof e < "u" ? e.exports = i() : (r = typeof globalThis < "u" ? globalThis : r || self).dayjs_plugin_advancedFormat = i();
  })(n, (function() {
    return function(r, i) {
      var s = i.prototype, c = s.format;
      s.format = function(C) {
        var w = this, v = this.$locale();
        if (!this.isValid()) return c.bind(this)(C);
        var M = this.$utils(), A = (C || "YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g, (function(D) {
          switch (D) {
            case "Q":
              return Math.ceil((w.$M + 1) / 3);
            case "Do":
              return v.ordinal(w.$D);
            case "gggg":
              return w.weekYear();
            case "GGGG":
              return w.isoWeekYear();
            case "wo":
              return v.ordinal(w.week(), "W");
            case "w":
            case "ww":
              return M.s(w.week(), D === "w" ? 1 : 2, "0");
            case "W":
            case "WW":
              return M.s(w.isoWeek(), D === "W" ? 1 : 2, "0");
            case "k":
            case "kk":
              return M.s(String(w.$H === 0 ? 24 : w.$H), D === "k" ? 1 : 2, "0");
            case "X":
              return Math.floor(w.$d.getTime() / 1e3);
            case "x":
              return w.$d.getTime();
            case "z":
              return "[" + w.offsetName() + "]";
            case "zzz":
              return "[" + w.offsetName("long") + "]";
            default:
              return D;
          }
        }));
        return c.bind(this)(A);
      };
    };
  }));
})), Li = /* @__PURE__ */ ie(((t, e, n) => {
  (function(r, i) {
    typeof t == "object" && typeof e < "u" ? e.exports = i() : (r = typeof globalThis < "u" ? globalThis : r || self).dayjs_plugin_duration = i();
  })(n, (function() {
    var r, i, s = 1e3, c = 6e4, C = 36e5, w = 864e5, v = 31536e6, M = 2628e6, A = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/, D = /\[([^\]]+)]|YYYY|YY|Y|M{1,2}|D{1,2}|H{1,2}|m{1,2}|s{1,2}|SSS/g, p = {
      years: v,
      months: M,
      days: w,
      hours: C,
      minutes: c,
      seconds: s,
      milliseconds: 1,
      weeks: 6048e5
    }, V = function(Y) {
      return Y instanceof K;
    }, J = function(Y, x, k) {
      return new K(Y, k, x.$l);
    }, L = function(Y) {
      return i.p(Y) + "s";
    }, F = function(Y) {
      return Y < 0;
    }, E = function(Y) {
      return F(Y) ? Math.ceil(Y) : Math.floor(Y);
    }, I = function(Y) {
      return Math.abs(Y);
    }, U = function(Y, x) {
      return Y ? F(Y) ? {
        negative: !0,
        format: "" + I(Y) + x
      } : {
        negative: !1,
        format: "" + Y + x
      } : {
        negative: !1,
        format: ""
      };
    }, K = (function() {
      function Y(k, m, T) {
        var a = this;
        if (this.$d = {}, this.$l = T, k === void 0 && (this.$ms = 0, this.parseFromMilliseconds()), m) return J(k * p[L(m)], this);
        if (typeof k == "number") return this.$ms = k, this.parseFromMilliseconds(), this;
        if (typeof k == "object") return Object.keys(k).forEach((function(d) {
          a.$d[L(d)] = k[d];
        })), this.calMilliseconds(), this;
        if (typeof k == "string") {
          var f = k.match(A);
          if (f) {
            var l = f.slice(2).map((function(d) {
              return d != null ? Number(d) : 0;
            }));
            return this.$d.years = l[0], this.$d.months = l[1], this.$d.weeks = l[2], this.$d.days = l[3], this.$d.hours = l[4], this.$d.minutes = l[5], this.$d.seconds = l[6], this.calMilliseconds(), this;
          }
        }
        return this;
      }
      var x = Y.prototype;
      return x.calMilliseconds = function() {
        var k = this;
        this.$ms = Object.keys(this.$d).reduce((function(m, T) {
          return m + (k.$d[T] || 0) * p[T];
        }), 0);
      }, x.parseFromMilliseconds = function() {
        var k = this.$ms;
        this.$d.years = E(k / v), k %= v, this.$d.months = E(k / M), k %= M, this.$d.days = E(k / w), k %= w, this.$d.hours = E(k / C), k %= C, this.$d.minutes = E(k / c), k %= c, this.$d.seconds = E(k / s), k %= s, this.$d.milliseconds = k;
      }, x.toISOString = function() {
        var k = U(this.$d.years, "Y"), m = U(this.$d.months, "M"), T = +this.$d.days || 0;
        this.$d.weeks && (T += 7 * this.$d.weeks);
        var a = U(T, "D"), f = U(this.$d.hours, "H"), l = U(this.$d.minutes, "M"), d = this.$d.seconds || 0;
        this.$d.milliseconds && (d += this.$d.milliseconds / 1e3, d = Math.round(1e3 * d) / 1e3);
        var $ = U(d, "S"), o = k.negative || m.negative || a.negative || f.negative || l.negative || $.negative, z = f.format || l.format || $.format ? "T" : "", u = (o ? "-" : "") + "P" + k.format + m.format + a.format + z + f.format + l.format + $.format;
        return u === "P" || u === "-P" ? "P0D" : u;
      }, x.toJSON = function() {
        return this.toISOString();
      }, x.format = function(k) {
        var m = k || "YYYY-MM-DDTHH:mm:ss", T = {
          Y: this.$d.years,
          YY: i.s(this.$d.years, 2, "0"),
          YYYY: i.s(this.$d.years, 4, "0"),
          M: this.$d.months,
          MM: i.s(this.$d.months, 2, "0"),
          D: this.$d.days,
          DD: i.s(this.$d.days, 2, "0"),
          H: this.$d.hours,
          HH: i.s(this.$d.hours, 2, "0"),
          m: this.$d.minutes,
          mm: i.s(this.$d.minutes, 2, "0"),
          s: this.$d.seconds,
          ss: i.s(this.$d.seconds, 2, "0"),
          SSS: i.s(this.$d.milliseconds, 3, "0")
        };
        return m.replace(D, (function(a, f) {
          return f || String(T[a]);
        }));
      }, x.as = function(k) {
        return this.$ms / p[L(k)];
      }, x.get = function(k) {
        var m = this.$ms, T = L(k);
        return T === "milliseconds" ? m %= 1e3 : m = T === "weeks" ? E(m / p[T]) : this.$d[T], m || 0;
      }, x.add = function(k, m, T) {
        var a = m ? k * p[L(m)] : V(k) ? k.$ms : J(k, this).$ms;
        return J(this.$ms + a * (T ? -1 : 1), this);
      }, x.subtract = function(k, m) {
        return this.add(k, m, !0);
      }, x.locale = function(k) {
        var m = this.clone();
        return m.$l = k, m;
      }, x.clone = function() {
        return J(this.$ms, this);
      }, x.humanize = function(k) {
        return r().add(this.$ms, "ms").locale(this.$l).fromNow(!k);
      }, x.valueOf = function() {
        return this.asMilliseconds();
      }, x.milliseconds = function() {
        return this.get("milliseconds");
      }, x.asMilliseconds = function() {
        return this.as("milliseconds");
      }, x.seconds = function() {
        return this.get("seconds");
      }, x.asSeconds = function() {
        return this.as("seconds");
      }, x.minutes = function() {
        return this.get("minutes");
      }, x.asMinutes = function() {
        return this.as("minutes");
      }, x.hours = function() {
        return this.get("hours");
      }, x.asHours = function() {
        return this.as("hours");
      }, x.days = function() {
        return this.get("days");
      }, x.asDays = function() {
        return this.as("days");
      }, x.weeks = function() {
        return this.get("weeks");
      }, x.asWeeks = function() {
        return this.as("weeks");
      }, x.months = function() {
        return this.get("months");
      }, x.asMonths = function() {
        return this.as("months");
      }, x.years = function() {
        return this.get("years");
      }, x.asYears = function() {
        return this.as("years");
      }, Y;
    })(), _ = function(Y, x, k) {
      return Y.add(x.years() * k, "y").add(x.months() * k, "M").add(x.days() * k, "d").add(x.hours() * k, "h").add(x.minutes() * k, "m").add(x.seconds() * k, "s").add(x.milliseconds() * k, "ms");
    };
    return function(Y, x, k) {
      r = k, i = k().$utils(), k.duration = function(a, f) {
        return J(a, { $l: k.locale() }, f);
      }, k.isDuration = V;
      var m = x.prototype.add, T = x.prototype.subtract;
      x.prototype.add = function(a, f) {
        return V(a) ? _(this, a, 1) : m.bind(this)(a, f);
      }, x.prototype.subtract = function(a, f) {
        return V(a) ? _(this, a, -1) : T.bind(this)(a, f);
      };
    };
  }));
})), Ei = Vn(), rt = /* @__PURE__ */ zt(Pn()), Ui = /* @__PURE__ */ zt(Yi()), Ii = /* @__PURE__ */ zt(Fi()), Hi = /* @__PURE__ */ zt(Ai()), Wi = /* @__PURE__ */ zt(Li()), ve = (function() {
  var t = /* @__PURE__ */ y(function(a, f, l, d) {
    for (l = l || {}, d = a.length; d--; l[a[d]] = f) ;
    return l;
  }, "o"), e = [
    6,
    8,
    10,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    33,
    35,
    36,
    38,
    40
  ], n = [1, 26], r = [1, 27], i = [1, 28], s = [1, 29], c = [1, 30], C = [1, 31], w = [1, 32], v = [1, 33], M = [1, 34], A = [1, 9], D = [1, 10], p = [1, 11], V = [1, 12], J = [1, 13], L = [1, 14], F = [1, 15], E = [1, 16], I = [1, 19], U = [1, 20], K = [1, 21], _ = [1, 22], Y = [1, 23], x = [1, 25], k = [1, 35], m = {
    trace: /* @__PURE__ */ y(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      gantt: 4,
      document: 5,
      EOF: 6,
      line: 7,
      SPACE: 8,
      statement: 9,
      NL: 10,
      weekday: 11,
      weekday_monday: 12,
      weekday_tuesday: 13,
      weekday_wednesday: 14,
      weekday_thursday: 15,
      weekday_friday: 16,
      weekday_saturday: 17,
      weekday_sunday: 18,
      weekend: 19,
      weekend_friday: 20,
      weekend_saturday: 21,
      dateFormat: 22,
      inclusiveEndDates: 23,
      topAxis: 24,
      axisFormat: 25,
      tickInterval: 26,
      excludes: 27,
      includes: 28,
      todayMarker: 29,
      title: 30,
      acc_title: 31,
      acc_title_value: 32,
      acc_descr: 33,
      acc_descr_value: 34,
      acc_descr_multiline_value: 35,
      section: 36,
      clickStatement: 37,
      taskTxt: 38,
      taskData: 39,
      click: 40,
      callbackname: 41,
      callbackargs: 42,
      href: 43,
      clickStatementDebug: 44,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      4: "gantt",
      6: "EOF",
      8: "SPACE",
      10: "NL",
      12: "weekday_monday",
      13: "weekday_tuesday",
      14: "weekday_wednesday",
      15: "weekday_thursday",
      16: "weekday_friday",
      17: "weekday_saturday",
      18: "weekday_sunday",
      20: "weekend_friday",
      21: "weekend_saturday",
      22: "dateFormat",
      23: "inclusiveEndDates",
      24: "topAxis",
      25: "axisFormat",
      26: "tickInterval",
      27: "excludes",
      28: "includes",
      29: "todayMarker",
      30: "title",
      31: "acc_title",
      32: "acc_title_value",
      33: "acc_descr",
      34: "acc_descr_value",
      35: "acc_descr_multiline_value",
      36: "section",
      38: "taskTxt",
      39: "taskData",
      40: "click",
      41: "callbackname",
      42: "callbackargs",
      43: "href"
    },
    productions_: [
      0,
      [3, 3],
      [5, 0],
      [5, 2],
      [7, 2],
      [7, 1],
      [7, 1],
      [7, 1],
      [11, 1],
      [11, 1],
      [11, 1],
      [11, 1],
      [11, 1],
      [11, 1],
      [11, 1],
      [19, 1],
      [19, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 2],
      [9, 2],
      [9, 1],
      [9, 1],
      [9, 1],
      [9, 2],
      [37, 2],
      [37, 3],
      [37, 3],
      [37, 4],
      [37, 3],
      [37, 4],
      [37, 2],
      [44, 2],
      [44, 3],
      [44, 3],
      [44, 4],
      [44, 3],
      [44, 4],
      [44, 2]
    ],
    performAction: /* @__PURE__ */ y(function(a, f, l, d, $, o, z) {
      var u = o.length - 1;
      switch ($) {
        case 1:
          return o[u - 1];
        case 2:
          this.$ = [];
          break;
        case 3:
          o[u - 1].push(o[u]), this.$ = o[u - 1];
          break;
        case 4:
        case 5:
          this.$ = o[u];
          break;
        case 6:
        case 7:
          this.$ = [];
          break;
        case 8:
          d.setWeekday("monday");
          break;
        case 9:
          d.setWeekday("tuesday");
          break;
        case 10:
          d.setWeekday("wednesday");
          break;
        case 11:
          d.setWeekday("thursday");
          break;
        case 12:
          d.setWeekday("friday");
          break;
        case 13:
          d.setWeekday("saturday");
          break;
        case 14:
          d.setWeekday("sunday");
          break;
        case 15:
          d.setWeekend("friday");
          break;
        case 16:
          d.setWeekend("saturday");
          break;
        case 17:
          d.setDateFormat(o[u].substr(11)), this.$ = o[u].substr(11);
          break;
        case 18:
          d.enableInclusiveEndDates(), this.$ = o[u].substr(18);
          break;
        case 19:
          d.TopAxis(), this.$ = o[u].substr(8);
          break;
        case 20:
          d.setAxisFormat(o[u].substr(11)), this.$ = o[u].substr(11);
          break;
        case 21:
          d.setTickInterval(o[u].substr(13)), this.$ = o[u].substr(13);
          break;
        case 22:
          d.setExcludes(o[u].substr(9)), this.$ = o[u].substr(9);
          break;
        case 23:
          d.setIncludes(o[u].substr(9)), this.$ = o[u].substr(9);
          break;
        case 24:
          d.setTodayMarker(o[u].substr(12)), this.$ = o[u].substr(12);
          break;
        case 27:
          d.setDiagramTitle(o[u].substr(6)), this.$ = o[u].substr(6);
          break;
        case 28:
          this.$ = o[u].trim(), d.setAccTitle(this.$);
          break;
        case 29:
        case 30:
          this.$ = o[u].trim(), d.setAccDescription(this.$);
          break;
        case 31:
          d.addSection(o[u].substr(8)), this.$ = o[u].substr(8);
          break;
        case 33:
          d.addTask(o[u - 1], o[u]), this.$ = "task";
          break;
        case 34:
          this.$ = o[u - 1], d.setClickEvent(o[u - 1], o[u], null);
          break;
        case 35:
          this.$ = o[u - 2], d.setClickEvent(o[u - 2], o[u - 1], o[u]);
          break;
        case 36:
          this.$ = o[u - 2], d.setClickEvent(o[u - 2], o[u - 1], null), d.setLink(o[u - 2], o[u]);
          break;
        case 37:
          this.$ = o[u - 3], d.setClickEvent(o[u - 3], o[u - 2], o[u - 1]), d.setLink(o[u - 3], o[u]);
          break;
        case 38:
          this.$ = o[u - 2], d.setClickEvent(o[u - 2], o[u], null), d.setLink(o[u - 2], o[u - 1]);
          break;
        case 39:
          this.$ = o[u - 3], d.setClickEvent(o[u - 3], o[u - 1], o[u]), d.setLink(o[u - 3], o[u - 2]);
          break;
        case 40:
          this.$ = o[u - 1], d.setLink(o[u - 1], o[u]);
          break;
        case 41:
        case 47:
          this.$ = o[u - 1] + " " + o[u];
          break;
        case 42:
        case 43:
        case 45:
          this.$ = o[u - 2] + " " + o[u - 1] + " " + o[u];
          break;
        case 44:
        case 46:
          this.$ = o[u - 3] + " " + o[u - 2] + " " + o[u - 1] + " " + o[u];
      }
    }, "anonymous"),
    table: [
      {
        3: 1,
        4: [1, 2]
      },
      { 1: [3] },
      t(e, [2, 2], { 5: 3 }),
      {
        6: [1, 4],
        7: 5,
        8: [1, 6],
        9: 7,
        10: [1, 8],
        11: 17,
        12: n,
        13: r,
        14: i,
        15: s,
        16: c,
        17: C,
        18: w,
        19: 18,
        20: v,
        21: M,
        22: A,
        23: D,
        24: p,
        25: V,
        26: J,
        27: L,
        28: F,
        29: E,
        30: I,
        31: U,
        33: K,
        35: _,
        36: Y,
        37: 24,
        38: x,
        40: k
      },
      t(e, [2, 7], { 1: [2, 1] }),
      t(e, [2, 3]),
      {
        9: 36,
        11: 17,
        12: n,
        13: r,
        14: i,
        15: s,
        16: c,
        17: C,
        18: w,
        19: 18,
        20: v,
        21: M,
        22: A,
        23: D,
        24: p,
        25: V,
        26: J,
        27: L,
        28: F,
        29: E,
        30: I,
        31: U,
        33: K,
        35: _,
        36: Y,
        37: 24,
        38: x,
        40: k
      },
      t(e, [2, 5]),
      t(e, [2, 6]),
      t(e, [2, 17]),
      t(e, [2, 18]),
      t(e, [2, 19]),
      t(e, [2, 20]),
      t(e, [2, 21]),
      t(e, [2, 22]),
      t(e, [2, 23]),
      t(e, [2, 24]),
      t(e, [2, 25]),
      t(e, [2, 26]),
      t(e, [2, 27]),
      { 32: [1, 37] },
      { 34: [1, 38] },
      t(e, [2, 30]),
      t(e, [2, 31]),
      t(e, [2, 32]),
      { 39: [1, 39] },
      t(e, [2, 8]),
      t(e, [2, 9]),
      t(e, [2, 10]),
      t(e, [2, 11]),
      t(e, [2, 12]),
      t(e, [2, 13]),
      t(e, [2, 14]),
      t(e, [2, 15]),
      t(e, [2, 16]),
      {
        41: [1, 40],
        43: [1, 41]
      },
      t(e, [2, 4]),
      t(e, [2, 28]),
      t(e, [2, 29]),
      t(e, [2, 33]),
      t(e, [2, 34], {
        42: [1, 42],
        43: [1, 43]
      }),
      t(e, [2, 40], { 41: [1, 44] }),
      t(e, [2, 35], { 43: [1, 45] }),
      t(e, [2, 36]),
      t(e, [2, 38], { 42: [1, 46] }),
      t(e, [2, 37]),
      t(e, [2, 39])
    ],
    defaultActions: {},
    parseError: /* @__PURE__ */ y(function(a, f) {
      if (f.recoverable) this.trace(a);
      else {
        var l = new Error(a);
        throw l.hash = f, l;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ y(function(a) {
      var f = this, l = [0], d = [], $ = [null], o = [], z = this.table, u = "", O = 0, h = 0, S = 0, H = 2, N = 1, j = o.slice.call(arguments, 1), B = Object.create(this.lexer), R = { yy: {} };
      for (var dt in this.yy) Object.prototype.hasOwnProperty.call(this.yy, dt) && (R.yy[dt] = this.yy[dt]);
      B.setInput(a, R.yy), R.yy.lexer = B, R.yy.parser = this, typeof B.yylloc > "u" && (B.yylloc = {});
      var b = B.yylloc;
      o.push(b);
      var W = B.options && B.options.ranges;
      typeof R.yy.parseError == "function" ? this.parseError = R.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function P(ot) {
        l.length = l.length - 2 * ot, $.length = $.length - ot, o.length = o.length - ot;
      }
      y(P, "popStack");
      function g() {
        var ot = d.pop() || B.lex() || N;
        return typeof ot != "number" && (ot instanceof Array && (d = ot, ot = d.pop()), ot = f.symbols_[ot] || ot), ot;
      }
      y(g, "lex");
      for (var Z, G, Q, q, it, st = {}, Tt, at, Ie, Rt; ; ) {
        if (Q = l[l.length - 1], this.defaultActions[Q] ? q = this.defaultActions[Q] : ((Z === null || typeof Z > "u") && (Z = g()), q = z[Q] && z[Q][Z]), typeof q > "u" || !q.length || !q[0]) {
          var se = "";
          Rt = [];
          for (Tt in z[Q]) this.terminals_[Tt] && Tt > H && Rt.push("'" + this.terminals_[Tt] + "'");
          B.showPosition ? se = "Parse error on line " + (O + 1) + `:
` + B.showPosition() + `
Expecting ` + Rt.join(", ") + ", got '" + (this.terminals_[Z] || Z) + "'" : se = "Parse error on line " + (O + 1) + ": Unexpected " + (Z == N ? "end of input" : "'" + (this.terminals_[Z] || Z) + "'"), this.parseError(se, {
            text: B.match,
            token: this.terminals_[Z] || Z,
            line: B.yylineno,
            loc: b,
            expected: Rt
          });
        }
        if (q[0] instanceof Array && q.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + Q + ", token: " + Z);
        switch (q[0]) {
          case 1:
            l.push(Z), $.push(B.yytext), o.push(B.yylloc), l.push(q[1]), Z = null, G ? (Z = G, G = null) : (h = B.yyleng, u = B.yytext, O = B.yylineno, b = B.yylloc, S > 0);
            break;
          case 2:
            if (at = this.productions_[q[1]][1], st.$ = $[$.length - at], st._$ = {
              first_line: o[o.length - (at || 1)].first_line,
              last_line: o[o.length - 1].last_line,
              first_column: o[o.length - (at || 1)].first_column,
              last_column: o[o.length - 1].last_column
            }, W && (st._$.range = [o[o.length - (at || 1)].range[0], o[o.length - 1].range[1]]), it = this.performAction.apply(st, [
              u,
              h,
              O,
              R.yy,
              q[1],
              $,
              o
            ].concat(j)), typeof it < "u") return it;
            at && (l = l.slice(0, -1 * at * 2), $ = $.slice(0, -1 * at), o = o.slice(0, -1 * at)), l.push(this.productions_[q[1]][0]), $.push(st.$), o.push(st._$), Ie = z[l[l.length - 2]][l[l.length - 1]], l.push(Ie);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  m.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ y(function(a, f) {
        if (this.yy.parser) this.yy.parser.parseError(a, f);
        else throw new Error(a);
      }, "parseError"),
      setInput: /* @__PURE__ */ y(function(a, f) {
        return this.yy = f || this.yy || {}, this._input = a, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ y(function() {
        var a = this._input[0];
        return this.yytext += a, this.yyleng++, this.offset++, this.match += a, this.matched += a, a.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), a;
      }, "input"),
      unput: /* @__PURE__ */ y(function(a) {
        var f = a.length, l = a.split(/(?:\r\n?|\n)/g);
        this._input = a + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - f), this.offset -= f;
        var d = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), l.length - 1 && (this.yylineno -= l.length - 1);
        var $ = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: l ? (l.length === d.length ? this.yylloc.first_column : 0) + d[d.length - l.length].length - l[0].length : this.yylloc.first_column - f
        }, this.options.ranges && (this.yylloc.range = [$[0], $[0] + this.yyleng - f]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ y(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ y(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ y(function(a) {
        this.unput(this.match.slice(a));
      }, "less"),
      pastInput: /* @__PURE__ */ y(function() {
        var a = this.matched.substr(0, this.matched.length - this.match.length);
        return (a.length > 20 ? "..." : "") + a.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ y(function() {
        var a = this.match;
        return a.length < 20 && (a += this._input.substr(0, 20 - a.length)), (a.substr(0, 20) + (a.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ y(function() {
        var a = this.pastInput(), f = new Array(a.length + 1).join("-");
        return a + this.upcomingInput() + `
` + f + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ y(function(a, f) {
        var l, d, $;
        if (this.options.backtrack_lexer && ($ = {
          yylineno: this.yylineno,
          yylloc: {
            first_line: this.yylloc.first_line,
            last_line: this.last_line,
            first_column: this.yylloc.first_column,
            last_column: this.yylloc.last_column
          },
          yytext: this.yytext,
          match: this.match,
          matches: this.matches,
          matched: this.matched,
          yyleng: this.yyleng,
          offset: this.offset,
          _more: this._more,
          _input: this._input,
          yy: this.yy,
          conditionStack: this.conditionStack.slice(0),
          done: this.done
        }, this.options.ranges && ($.yylloc.range = this.yylloc.range.slice(0))), d = a[0].match(/(?:\r\n?|\n).*/g), d && (this.yylineno += d.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: d ? d[d.length - 1].length - d[d.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + a[0].length
        }, this.yytext += a[0], this.match += a[0], this.matches = a, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(a[0].length), this.matched += a[0], l = this.performAction.call(this, this.yy, this, f, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), l) return l;
        if (this._backtrack) {
          for (var o in $) this[o] = $[o];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ y(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var a, f, l, d;
        this._more || (this.yytext = "", this.match = "");
        for (var $ = this._currentRules(), o = 0; o < $.length; o++)
          if (l = this._input.match(this.rules[$[o]]), l && (!f || l[0].length > f[0].length)) {
            if (f = l, d = o, this.options.backtrack_lexer) {
              if (a = this.test_match(l, $[o]), a !== !1) return a;
              if (this._backtrack) {
                f = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return f ? (a = this.test_match(f, $[d]), a !== !1 ? a : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ y(function() {
        var a = this.next();
        return a || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ y(function(a) {
        this.conditionStack.push(a);
      }, "begin"),
      popState: /* @__PURE__ */ y(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ y(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ y(function(a) {
        return a = this.conditionStack.length - 1 - Math.abs(a || 0), a >= 0 ? this.conditionStack[a] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ y(function(a) {
        this.begin(a);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ y(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ y(function(a, f, l, d) {
        switch (l) {
          case 0:
            return this.begin("open_directive"), "open_directive";
          case 1:
            return this.begin("acc_title"), 31;
          case 2:
            return this.popState(), "acc_title_value";
          case 3:
            return this.begin("acc_descr"), 33;
          case 4:
            return this.popState(), "acc_descr_value";
          case 5:
            this.begin("acc_descr_multiline");
            break;
          case 6:
            this.popState();
            break;
          case 7:
            return "acc_descr_multiline_value";
          case 8:
            break;
          case 9:
            break;
          case 10:
            break;
          case 11:
            return 10;
          case 12:
            break;
          case 13:
            break;
          case 14:
            this.begin("href");
            break;
          case 15:
            this.popState();
            break;
          case 16:
            return 43;
          case 17:
            this.begin("callbackname");
            break;
          case 18:
            this.popState();
            break;
          case 19:
            this.popState(), this.begin("callbackargs");
            break;
          case 20:
            return 41;
          case 21:
            this.popState();
            break;
          case 22:
            return 42;
          case 23:
            this.begin("click");
            break;
          case 24:
            this.popState();
            break;
          case 25:
            return 40;
          case 26:
            return 4;
          case 27:
            return 22;
          case 28:
            return 23;
          case 29:
            return 24;
          case 30:
            return 25;
          case 31:
            return 26;
          case 32:
            return 28;
          case 33:
            return 27;
          case 34:
            return 29;
          case 35:
            return 12;
          case 36:
            return 13;
          case 37:
            return 14;
          case 38:
            return 15;
          case 39:
            return 16;
          case 40:
            return 17;
          case 41:
            return 18;
          case 42:
            return 20;
          case 43:
            return 21;
          case 44:
            return "date";
          case 45:
            return 30;
          case 46:
            return "accDescription";
          case 47:
            return 36;
          case 48:
            return 38;
          case 49:
            return 39;
          case 50:
            return ":";
          case 51:
            return 6;
          case 52:
            return "INVALID";
        }
      }, "anonymous"),
      rules: [
        /^(?:%%\{)/i,
        /^(?:accTitle\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*\{\s*)/i,
        /^(?:[\}])/i,
        /^(?:[^\}]*)/i,
        /^(?:%%(?!\{)*[^\n]*)/i,
        /^(?:[^\}]%%*[^\n]*)/i,
        /^(?:%%*[^\n]*[\n]*)/i,
        /^(?:[\n]+)/i,
        /^(?:\s+)/i,
        /^(?:%[^\n]*)/i,
        /^(?:href[\s]+["])/i,
        /^(?:["])/i,
        /^(?:[^"]*)/i,
        /^(?:call[\s]+)/i,
        /^(?:\([\s]*\))/i,
        /^(?:\()/i,
        /^(?:[^(]*)/i,
        /^(?:\))/i,
        /^(?:[^)]*)/i,
        /^(?:click[\s]+)/i,
        /^(?:[\s\n])/i,
        /^(?:[^\s\n]*)/i,
        /^(?:gantt\b)/i,
        /^(?:dateFormat\s[^#\n;]+)/i,
        /^(?:inclusiveEndDates\b)/i,
        /^(?:topAxis\b)/i,
        /^(?:axisFormat\s[^#\n;]+)/i,
        /^(?:tickInterval\s[^#\n;]+)/i,
        /^(?:includes\s[^#\n;]+)/i,
        /^(?:excludes\s[^#\n;]+)/i,
        /^(?:todayMarker\s[^\n;]+)/i,
        /^(?:weekday\s+monday\b)/i,
        /^(?:weekday\s+tuesday\b)/i,
        /^(?:weekday\s+wednesday\b)/i,
        /^(?:weekday\s+thursday\b)/i,
        /^(?:weekday\s+friday\b)/i,
        /^(?:weekday\s+saturday\b)/i,
        /^(?:weekday\s+sunday\b)/i,
        /^(?:weekend\s+friday\b)/i,
        /^(?:weekend\s+saturday\b)/i,
        /^(?:\d\d\d\d-\d\d-\d\d\b)/i,
        /^(?:title\s[^\n]+)/i,
        /^(?:accDescription\s[^#\n;]+)/i,
        /^(?:section\s[^\n]+)/i,
        /^(?:[^:\n]+)/i,
        /^(?::[^#\n;]+)/i,
        /^(?::)/i,
        /^(?:$)/i,
        /^(?:.)/i
      ],
      conditions: {
        acc_descr_multiline: {
          rules: [6, 7],
          inclusive: !1
        },
        acc_descr: {
          rules: [4],
          inclusive: !1
        },
        acc_title: {
          rules: [2],
          inclusive: !1
        },
        callbackargs: {
          rules: [21, 22],
          inclusive: !1
        },
        callbackname: {
          rules: [
            18,
            19,
            20
          ],
          inclusive: !1
        },
        href: {
          rules: [15, 16],
          inclusive: !1
        },
        click: {
          rules: [24, 25],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            1,
            3,
            5,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            17,
            23,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47,
            48,
            49,
            50,
            51,
            52
          ],
          inclusive: !0
        }
      }
    };
  })();
  function T() {
    this.yy = {};
  }
  return y(T, "Parser"), T.prototype = m, m.Parser = T, new T();
})();
ve.parser = ve;
var Oi = ve;
rt.default.extend(Ui.default);
rt.default.extend(Ii.default);
rt.default.extend(Hi.default);
var qe = {
  friday: 5,
  saturday: 6
}, ut = "", Ce = "", $e = void 0, _e = "", Et = [], Ut = [], Se = /* @__PURE__ */ new Map(), Ye = [], ne = [], It = "", Fe = "", bn = [
  "active",
  "done",
  "crit",
  "milestone",
  "vert"
], Ae = [], _t = "", Gt = !1, Le = !1, Ee = "sunday", re = "saturday", xe = 0, Ni = /* @__PURE__ */ y(function() {
  Ye = [], ne = [], It = "", Ae = [], Jt = 0, we = void 0, Kt = void 0, tt = [], ut = "", Ce = "", Fe = "", $e = void 0, _e = "", Et = [], Ut = [], Gt = !1, Le = !1, xe = 0, Se = /* @__PURE__ */ new Map(), _t = "", Nn(), Ee = "sunday", re = "saturday";
}, "clear"), Pi = /* @__PURE__ */ y(function(t) {
  _t = t;
}, "setDiagramId"), Bi = /* @__PURE__ */ y(function(t) {
  Ce = t;
}, "setAxisFormat"), Vi = /* @__PURE__ */ y(function() {
  return Ce;
}, "getAxisFormat"), zi = /* @__PURE__ */ y(function(t) {
  $e = t;
}, "setTickInterval"), Zi = /* @__PURE__ */ y(function() {
  return $e;
}, "getTickInterval"), Gi = /* @__PURE__ */ y(function(t) {
  _e = t;
}, "setTodayMarker"), Ri = /* @__PURE__ */ y(function() {
  return _e;
}, "getTodayMarker"), ji = /* @__PURE__ */ y(function(t) {
  ut = t;
}, "setDateFormat"), Xi = /* @__PURE__ */ y(function() {
  Gt = !0;
}, "enableInclusiveEndDates"), qi = /* @__PURE__ */ y(function() {
  return Gt;
}, "endDatesAreInclusive"), Ji = /* @__PURE__ */ y(function() {
  Le = !0;
}, "enableTopAxis"), Ki = /* @__PURE__ */ y(function() {
  return Le;
}, "topAxisEnabled"), Qi = /* @__PURE__ */ y(function(t) {
  Fe = t;
}, "setDisplayMode"), ts = /* @__PURE__ */ y(function() {
  return Fe;
}, "getDisplayMode"), es = /* @__PURE__ */ y(function() {
  return ut;
}, "getDateFormat"), wn = /* @__PURE__ */ y((t, e) => {
  const n = e.toLowerCase().split(/[\s,]+/).filter((r) => r !== "");
  return [.../* @__PURE__ */ new Set([...t, ...n])];
}, "mergeTokens"), ns = /* @__PURE__ */ y(function(t) {
  Et = wn(Et, t);
}, "setIncludes"), rs = /* @__PURE__ */ y(function() {
  return Et;
}, "getIncludes"), is = /* @__PURE__ */ y(function(t) {
  Ut = wn(Ut, t);
}, "setExcludes"), ss = /* @__PURE__ */ y(function() {
  return Ut;
}, "getExcludes"), as = /* @__PURE__ */ y(function() {
  return Se;
}, "getLinks"), os = /* @__PURE__ */ y(function(t) {
  It = t, Ye.push(t);
}, "addSection"), cs = /* @__PURE__ */ y(function() {
  return Ye;
}, "getSections"), us = /* @__PURE__ */ y(function() {
  let t = Je();
  const e = 10;
  let n = 0;
  for (; !t && n < e; )
    t = Je(), n++;
  return ne = tt, ne;
}, "getTasks"), Mn = /* @__PURE__ */ y(function(t, e, n, r) {
  const i = t.format(e.trim()), s = t.format("YYYY-MM-DD");
  return r.includes(i) || r.includes(s) ? !1 : n.includes("weekends") && (t.isoWeekday() === qe[re] || t.isoWeekday() === qe[re] + 1) || n.includes(t.format("dddd").toLowerCase()) ? !0 : n.includes(i) || n.includes(s);
}, "isInvalidDate"), ls = /* @__PURE__ */ y(function(t) {
  Ee = t;
}, "setWeekday"), ds = /* @__PURE__ */ y(function() {
  return Ee;
}, "getWeekday"), hs = /* @__PURE__ */ y(function(t) {
  re = t;
}, "setWeekend"), Dn = /* @__PURE__ */ y(function(t, e, n, r) {
  if (!n.length || t.manualEndTime) return;
  let i;
  t.startTime instanceof Date ? i = (0, rt.default)(t.startTime) : i = (0, rt.default)(t.startTime, e, !0), i = i.add(1, "d");
  let s;
  t.endTime instanceof Date ? s = (0, rt.default)(t.endTime) : s = (0, rt.default)(t.endTime, e, !0);
  const [c, C] = fs(i, s, e, n, r);
  t.endTime = c.toDate(), t.renderEndTime = C;
}, "checkTaskDates"), fs = /* @__PURE__ */ y(function(t, e, n, r, i) {
  let s = !1, c = null;
  const C = e.add(1e4, "d");
  for (; t <= e; ) {
    if (s || (c = e.toDate()), s = Mn(t, n, r, i), s && (e = e.add(1, "d"), e > C))
      throw new Error("Failed to find a valid date that was not excluded by `excludes` after 10,000 iterations.");
    t = t.add(1, "d");
  }
  return [e, c];
}, "fixTaskDates"), Cn = /* @__PURE__ */ y(function(t, e) {
  ft.warn(`Gantt: the "${t}" statement references unknown task id(s): ${e.join(", ")}. Make sure the referenced tasks exist and declare an id. Milestones need both an id and a duration, e.g. "Milestone :milestone, m1, 2023-01-01, 0d".`);
}, "warnAboutUnknownTaskIds"), be = /* @__PURE__ */ y(function(t, e, n) {
  if (n = n.trim(), (/* @__PURE__ */ y((s) => {
    const c = s.trim();
    return c === "x" || c === "X";
  }, "isTimestampFormat"))(e) && /^\d+$/.test(n)) return new Date(Number(n));
  const r = /^after\s+(?<ids>[\d\w- ]+)/.exec(n);
  if (r !== null) {
    let s = null;
    const c = [], C = r.groups.ids.split(" ").filter((v) => v !== "");
    for (const v of C) {
      const M = Ct(v);
      if (M === void 0) {
        c.push(v);
        continue;
      }
      (!s || M.endTime > s.endTime) && (s = M);
    }
    if (c.length > 0 && Cn("after", c), s) return s.endTime;
    const w = /* @__PURE__ */ new Date();
    return w.setHours(0, 0, 0, 0), w;
  }
  let i = (0, rt.default)(n, e.trim(), !0);
  if (i.isValid()) return i.toDate();
  {
    ft.debug("Invalid date:" + n), ft.debug("With date format:" + e.trim());
    const s = new Date(n);
    if (s === void 0 || isNaN(s.getTime()) || s.getFullYear() < -1e4 || s.getFullYear() > 1e4) throw new Error("Invalid date:" + n);
    return s;
  }
}, "getStartDate"), $n = /* @__PURE__ */ y(function(t) {
  const e = /^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());
  return e !== null ? [Number.parseFloat(e[1]), e[2]] : [NaN, "ms"];
}, "parseDuration"), _n = /* @__PURE__ */ y(function(t, e, n, r = !1) {
  n = n.trim();
  const i = /^until\s+(?<ids>[\d\w- ]+)/.exec(n);
  if (i !== null) {
    let v = null;
    const M = [], A = i.groups.ids.split(" ").filter((p) => p !== "");
    for (const p of A) {
      const V = Ct(p);
      if (V === void 0) {
        M.push(p);
        continue;
      }
      (!v || V.startTime < v.startTime) && (v = V);
    }
    if (M.length > 0 && Cn("until", M), v) return v.startTime;
    const D = /* @__PURE__ */ new Date();
    return D.setHours(0, 0, 0, 0), D;
  }
  let s = (0, rt.default)(n, e.trim(), !0);
  if (s.isValid())
    return r && (s = s.add(1, "d")), s.toDate();
  let c = (0, rt.default)(t);
  const [C, w] = $n(n);
  if (Number.isNaN(C)) ft.warn(`Gantt: "${n}" is neither a valid date for the "${e.trim()}" date format nor a valid duration (e.g. "3d"), so it is ignored and the task gets a zero duration. Milestones need a duration too, e.g. "Milestone :milestone, m1, 2023-01-01, 0d".`);
  else {
    const v = c.add(C, w);
    v.isValid() && (c = v);
  }
  return c.toDate();
}, "getEndDate"), Jt = 0, Ft = /* @__PURE__ */ y(function(t) {
  return t === void 0 ? (Jt = Jt + 1, "task" + Jt) : t;
}, "parseId"), gs = /* @__PURE__ */ y(function(t, e) {
  let n;
  e.substr(0, 1) === ":" ? n = e.substr(1, e.length) : n = e;
  const r = n.split(","), i = {};
  Ue(r, i, bn);
  for (let c = 0; c < r.length; c++) r[c] = r[c].trim();
  let s = "";
  switch (r.length) {
    case 1:
      i.id = Ft(), i.startTime = t.endTime, s = r[0];
      break;
    case 2:
      i.id = Ft(), i.startTime = be(void 0, ut, r[0]), s = r[1];
      break;
    case 3:
      i.id = Ft(r[0]), i.startTime = be(void 0, ut, r[1]), s = r[2];
  }
  return s && (i.endTime = _n(i.startTime, ut, s, Gt), i.manualEndTime = (0, rt.default)(s, "YYYY-MM-DD", !0).isValid(), Dn(i, ut, Ut, Et)), i;
}, "compileData"), ys = /* @__PURE__ */ y(function(t, e) {
  let n;
  e.substr(0, 1) === ":" ? n = e.substr(1, e.length) : n = e;
  const r = n.split(","), i = {};
  Ue(r, i, bn);
  for (let s = 0; s < r.length; s++) r[s] = r[s].trim();
  switch (r.length) {
    case 1:
      i.id = Ft(), i.startTime = {
        type: "prevTaskEnd",
        id: t
      }, i.endTime = { data: r[0] };
      break;
    case 2:
      i.id = Ft(), i.startTime = {
        type: "getStartDate",
        startData: r[0]
      }, i.endTime = { data: r[1] };
      break;
    case 3:
      i.id = Ft(r[0]), i.startTime = {
        type: "getStartDate",
        startData: r[1]
      }, i.endTime = { data: r[2] };
  }
  return i;
}, "parseData"), we, Kt, tt = [], Sn = {}, ms = /* @__PURE__ */ y(function(t, e) {
  const n = {
    section: It,
    type: It,
    processed: !1,
    manualEndTime: !1,
    renderEndTime: null,
    raw: { data: e },
    task: t,
    classes: []
  }, r = ys(Kt, e);
  n.raw.startTime = r.startTime, n.raw.endTime = r.endTime, n.id = r.id, n.prevTaskId = Kt, n.active = r.active, n.done = r.done, n.crit = r.crit, n.milestone = r.milestone, n.vert = r.vert, n.vert ? n.order = -1 : (n.order = xe, xe++);
  const i = tt.push(n);
  Kt = n.id, Sn[n.id] = i - 1;
}, "addTask"), Ct = /* @__PURE__ */ y(function(t) {
  const e = Sn[t];
  return tt[e];
}, "findTaskById"), ks = /* @__PURE__ */ y(function(t, e) {
  const n = {
    section: It,
    type: It,
    description: t,
    task: t,
    classes: []
  }, r = gs(we, e);
  n.startTime = r.startTime, n.endTime = r.endTime, n.id = r.id, n.active = r.active, n.done = r.done, n.crit = r.crit, n.milestone = r.milestone, n.vert = r.vert, we = n, ne.push(n);
}, "addTaskOrg"), Je = /* @__PURE__ */ y(function() {
  const t = /* @__PURE__ */ y(function(n) {
    const r = tt[n];
    let i = "";
    switch (tt[n].raw.startTime.type) {
      case "prevTaskEnd":
        r.startTime = Ct(r.prevTaskId).endTime;
        break;
      case "getStartDate":
        i = be(void 0, ut, tt[n].raw.startTime.startData), i && (tt[n].startTime = i);
    }
    return tt[n].startTime && (tt[n].endTime = _n(tt[n].startTime, ut, tt[n].raw.endTime.data, Gt), tt[n].endTime && (tt[n].processed = !0, tt[n].manualEndTime = (0, rt.default)(tt[n].raw.endTime.data, "YYYY-MM-DD", !0).isValid(), Dn(tt[n], ut, Ut, Et))), tt[n].processed;
  }, "compileTask");
  let e = !0;
  for (const [n, r] of tt.entries())
    t(n), e = e && r.processed;
  return e;
}, "compileTasks"), ps = /* @__PURE__ */ y(function(t, e) {
  let n = e;
  St().securityLevel !== "loose" && (n = (0, Ei.sanitizeUrl)(e)), t.split(",").forEach(function(r) {
    Ct(r) !== void 0 && (Fn(r, () => {
      window.open(n, "_self");
    }), Se.set(r, n));
  }), Yn(t, "clickable");
}, "setLink"), Yn = /* @__PURE__ */ y(function(t, e) {
  t.split(",").forEach(function(n) {
    let r = Ct(n);
    r !== void 0 && r.classes.push(e);
  });
}, "setClass"), Ts = /* @__PURE__ */ y(function(t, e, n) {
  if (St().securityLevel !== "loose" || e === void 0) return;
  let r = [];
  if (typeof n == "string") {
    r = n.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    for (let i = 0; i < r.length; i++) {
      let s = r[i].trim();
      s.startsWith('"') && s.endsWith('"') && (s = s.substr(1, s.length - 2)), r[i] = s;
    }
  }
  r.length === 0 && r.push(t), Ct(t) !== void 0 && Fn(t, () => {
    Bn.runFunc(e, ...r);
  });
}, "setClickFun"), Fn = /* @__PURE__ */ y(function(t, e) {
  Ae.push(function() {
    const n = _t ? `${_t}-${t}` : t, r = document.querySelector(`[id="${n}"]`);
    r !== null && r.addEventListener("click", function() {
      e();
    });
  }, function() {
    const n = _t ? `${_t}-${t}` : t, r = document.querySelector(`[id="${n}-text"]`);
    r !== null && r.addEventListener("click", function() {
      e();
    });
  });
}, "pushFun"), vs = {
  getConfig: /* @__PURE__ */ y(() => St().gantt, "getConfig"),
  clear: Ni,
  setDateFormat: ji,
  getDateFormat: es,
  enableInclusiveEndDates: Xi,
  endDatesAreInclusive: qi,
  enableTopAxis: Ji,
  topAxisEnabled: Ki,
  setAxisFormat: Bi,
  getAxisFormat: Vi,
  setTickInterval: zi,
  getTickInterval: Zi,
  setTodayMarker: Gi,
  getTodayMarker: Ri,
  setAccTitle: Hn,
  getAccTitle: In,
  setDiagramTitle: Un,
  getDiagramTitle: En,
  setDiagramId: Pi,
  setDisplayMode: Qi,
  getDisplayMode: ts,
  setAccDescription: Ln,
  getAccDescription: An,
  addSection: os,
  getSections: cs,
  getTasks: us,
  addTask: ms,
  findTaskById: Ct,
  addTaskOrg: ks,
  setIncludes: ns,
  getIncludes: rs,
  setExcludes: is,
  getExcludes: ss,
  setClickEvent: /* @__PURE__ */ y(function(t, e, n) {
    t.split(",").forEach(function(r) {
      Ts(r, e, n);
    }), Yn(t, "clickable");
  }, "setClickEvent"),
  setLink: ps,
  getLinks: as,
  bindFunctions: /* @__PURE__ */ y(function(t) {
    Ae.forEach(function(e) {
      e(t);
    });
  }, "bindFunctions"),
  parseDuration: $n,
  isInvalidDate: Mn,
  setWeekday: ls,
  getWeekday: ds,
  setWeekend: hs
};
function Ue(t, e, n) {
  let r = !0;
  for (; r; )
    r = !1, n.forEach(function(i) {
      const s = "^\\s*" + i + "\\s*$", c = new RegExp(s);
      t[0].match(c) && (e[i] = !0, t.shift(1), r = !0);
    });
}
y(Ue, "getTaskTags");
rt.default.extend(Wi.default);
var xs = /* @__PURE__ */ y(function() {
  ft.debug("Something is calling, setConf, remove the call");
}, "setConf"), Ke = {
  monday: Bt,
  tuesday: hn,
  wednesday: fn,
  thursday: bt,
  friday: gn,
  saturday: yn,
  sunday: Zt
}, bs = /* @__PURE__ */ y((t, e) => {
  let n = [...t].map(() => -1 / 0), r = [...t].sort((s, c) => s.startTime - c.startTime || s.order - c.order), i = 0;
  for (const s of r) for (let c = 0; c < n.length; c++) if (s.startTime >= n[c]) {
    n[c] = s.endTime, s.order = c + e, c > i && (i = c);
    break;
  }
  return i;
}, "getMaxIntersections"), ht, ke = 1e4, Cs = {
  parser: Oi,
  db: vs,
  renderer: {
    setConf: xs,
    draw: /* @__PURE__ */ y(function(t, e, n, r) {
      const i = St().gantt;
      r.db.setDiagramId(e);
      const s = St().securityLevel;
      let c;
      s === "sandbox" && (c = jt("#i" + e));
      const C = s === "sandbox" ? jt(c.nodes()[0].contentDocument.body) : jt("body"), w = s === "sandbox" ? c.nodes()[0].contentDocument : document, v = w.getElementById(e);
      ht = v.parentElement.offsetWidth, ht === void 0 && (ht = 1200), i.useWidth !== void 0 && (ht = i.useWidth);
      const M = r.db.getTasks(), A = M.filter((m) => !m.vert);
      let D = [];
      for (const m of A) D.push(m.type);
      D = k(D);
      const p = {};
      let V = 2 * i.topPadding;
      if (r.db.getDisplayMode() === "compact" || i.displayMode === "compact") {
        const m = {};
        for (const a of A) m[a.section] === void 0 ? m[a.section] = [a] : m[a.section].push(a);
        let T = 0;
        for (const a of Object.keys(m)) {
          const f = bs(m[a], T) + 1;
          T += f, V += f * (i.barHeight + i.barGap), p[a] = f;
        }
      } else {
        V += A.length * (i.barHeight + i.barGap);
        for (const m of D) p[m] = A.filter((T) => T.type === m).length;
      }
      v.setAttribute("viewBox", "0 0 " + ht + " " + V);
      const J = C.select(`[id="${e}"]`), L = Si().domain([Kn(M, function(m) {
        return m.startTime;
      }), Jn(M, function(m) {
        return m.endTime;
      })]).rangeRound([0, ht - i.leftPadding - i.rightPadding]);
      function F(m, T) {
        const a = m.startTime, f = T.startTime;
        let l = 0;
        return a > f ? l = 1 : a < f && (l = -1), l;
      }
      y(F, "taskCompare"), M.sort(F), E(M, ht, V), Wn(J, V, ht, i.useMaxWidth), J.append("text").text(r.db.getDiagramTitle()).attr("x", ht / 2).attr("y", i.titleTopMargin).attr("class", "titleText");
      function E(m, T, a) {
        const f = i.barHeight, l = f + i.barGap, d = i.topPadding, $ = i.leftPadding, o = Gn().domain([0, D.length]).range(["#00B9FA", "#F95002"]).interpolate(fr);
        U(l, d, $, T, a, m, r.db.getExcludes(), r.db.getIncludes()), _($, d, T, a), I(m, l, d, $, f, o, T), Y(l, d), x($, d, T, a);
      }
      y(E, "makeGantt");
      function I(m, T, a, f, l, d, $) {
        m.sort((h, S) => h.vert === S.vert ? 0 : h.vert ? 1 : -1);
        const o = m.filter((h) => !h.vert), z = [...new Set(o.map((h) => h.order))].map((h) => o.find((S) => S.order === h));
        J.append("g").selectAll("rect").data(z).enter().append("rect").attr("x", 0).attr("y", function(h, S) {
          return S = h.order, S * T + a - 2;
        }).attr("width", function() {
          return $ - i.rightPadding / 2;
        }).attr("height", T).attr("class", function(h) {
          for (const [S, H] of D.entries()) if (h.type === H) return "section section" + S % i.numberSectionStyles;
          return "section section0";
        }).enter();
        const u = J.append("g").selectAll("rect").data(m).enter(), O = r.db.getLinks();
        if (u.append("rect").attr("id", function(h) {
          return e + "-" + h.id;
        }).attr("rx", 3).attr("ry", 3).attr("x", function(h) {
          return h.milestone ? L(h.startTime) + f + 0.5 * (L(h.endTime) - L(h.startTime)) - 0.5 * l : L(h.startTime) + f;
        }).attr("y", function(h, S) {
          return S = h.order, h.vert ? i.gridLineStartPadding : S * T + a;
        }).attr("width", function(h) {
          return h.milestone ? l : h.vert ? 0.08 * l : L(h.renderEndTime || h.endTime) - L(h.startTime);
        }).attr("height", function(h) {
          return h.vert ? o.length * (i.barHeight + i.barGap) + i.barHeight * 2 : l;
        }).attr("transform-origin", function(h, S) {
          return S = h.order, (L(h.startTime) + f + 0.5 * (L(h.endTime) - L(h.startTime))).toString() + "px " + (S * T + a + 0.5 * l).toString() + "px";
        }).attr("class", function(h) {
          const S = "task";
          let H = "";
          h.classes.length > 0 && (H = h.classes.join(" "));
          let N = 0;
          for (const [B, R] of D.entries()) h.type === R && (N = B % i.numberSectionStyles);
          let j = "";
          return h.active ? h.crit ? j += " activeCrit" : j = " active" : h.done ? h.crit ? j = " doneCrit" : j = " done" : h.crit && (j += " crit"), j.length === 0 && (j = " task"), h.milestone && (j = " milestone " + j), h.vert && (j = " vert " + j), j += N, j += " " + H, S + j;
        }), u.append("text").attr("id", function(h) {
          return e + "-" + h.id + "-text";
        }).text(function(h) {
          return h.task;
        }).attr("font-size", i.fontSize).attr("x", function(h) {
          let S = L(h.startTime), H = L(h.renderEndTime || h.endTime);
          if (h.milestone && (S += 0.5 * (L(h.endTime) - L(h.startTime)) - 0.5 * l, H = S + l), h.vert) return L(h.startTime) + f;
          const N = this.getBBox().width;
          return N > H - S ? H + N + 1.5 * i.leftPadding > $ ? S + f - 5 : H + f + 5 : (H - S) / 2 + S + f;
        }).attr("y", function(h, S) {
          return h.vert ? i.gridLineStartPadding + o.length * (i.barHeight + i.barGap) + 60 : (S = h.order, S * T + i.barHeight / 2 + (i.fontSize / 2 - 2) + a);
        }).attr("text-height", l).attr("class", function(h) {
          const S = L(h.startTime);
          let H = L(h.endTime);
          h.milestone && (H = S + l);
          const N = this.getBBox().width;
          let j = "";
          h.classes.length > 0 && (j = h.classes.join(" "));
          let B = 0;
          for (const [dt, b] of D.entries()) h.type === b && (B = dt % i.numberSectionStyles);
          let R = "";
          return h.active && (h.crit ? R = "activeCritText" + B : R = "activeText" + B), h.done ? h.crit ? R = R + " doneCritText" + B : R = R + " doneText" + B : h.crit && (R = R + " critText" + B), h.milestone && (R += " milestoneText"), h.vert && (R += " vertText"), N > H - S ? H + N + 1.5 * i.leftPadding > $ ? j + " taskTextOutsideLeft taskTextOutside" + B + " " + R : j + " taskTextOutsideRight taskTextOutside" + B + " " + R + " width-" + N : j + " taskText taskText" + B + " " + R + " width-" + N;
        }), St().securityLevel === "sandbox") {
          let h;
          h = jt("#i" + e);
          const S = h.nodes()[0].contentDocument;
          u.filter(function(H) {
            return O.has(H.id);
          }).each(function(H) {
            var N = S.querySelector("#" + CSS.escape(e + "-" + H.id)), j = S.querySelector("#" + CSS.escape(e + "-" + H.id + "-text"));
            const B = N.parentNode;
            var R = S.createElement("a");
            R.setAttribute("xlink:href", O.get(H.id)), R.setAttribute("target", "_top"), B.appendChild(R), R.appendChild(N), R.appendChild(j);
          });
        }
      }
      y(I, "drawRects");
      function U(m, T, a, f, l, d, $, o) {
        if ($.length === 0 && o.length === 0) return;
        let z, u;
        for (const { startTime: N, endTime: j } of d)
          (z === void 0 || N < z) && (z = N), (u === void 0 || j > u) && (u = j);
        if (!z || !u) return;
        if ((0, rt.default)(u).diff((0, rt.default)(z), "year") > 5) {
          ft.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");
          return;
        }
        const O = r.db.getDateFormat(), h = [];
        let S = null, H = (0, rt.default)(z);
        for (; H.valueOf() <= u; )
          r.db.isInvalidDate(H, O, $, o) ? S ? S.end = H : S = {
            start: H,
            end: H
          } : S && (h.push(S), S = null), H = H.add(1, "d");
        J.append("g").selectAll("rect").data(h).enter().append("rect").attr("id", (N) => e + "-exclude-" + N.start.format("YYYY-MM-DD")).attr("x", (N) => L(N.start.startOf("day")) + a).attr("y", i.gridLineStartPadding).attr("width", (N) => L(N.end.endOf("day")) - L(N.start.startOf("day"))).attr("height", l - T - i.gridLineStartPadding).attr("transform-origin", function(N, j) {
          return (L(N.start) + a + 0.5 * (L(N.end) - L(N.start))).toString() + "px " + (j * m + 0.5 * l).toString() + "px";
        }).attr("class", "exclude-range");
      }
      y(U, "drawExcludeDays");
      function K(m, T, a, f) {
        if (a <= 0 || m > T) return 1 / 0;
        const l = T - m, d = rt.default.duration({ [f ?? "day"]: a }).asMilliseconds();
        return d <= 0 ? 1 / 0 : Math.ceil(l / d);
      }
      y(K, "getEstimatedTickCount");
      function _(m, T, a, f) {
        const l = r.db.getDateFormat(), d = r.db.getAxisFormat();
        let $;
        d ? $ = d : l === "D" ? $ = "%d" : $ = i.axisFormat ?? "%Y-%m-%d";
        let o = ar(L).tickSize(-f + T + i.gridLineStartPadding).tickFormat(ee($));
        const z = /^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(r.db.getTickInterval() || i.tickInterval);
        if (z !== null) {
          const u = parseInt(z[1], 10);
          if (isNaN(u) || u <= 0) ft.warn(`Invalid tick interval value: "${z[1]}". Skipping custom tick interval.`);
          else {
            const O = z[2], h = r.db.getWeekday() || i.weekday, S = L.domain(), H = K(S[0], S[1], u, O);
            if (H > ke) ft.warn(`The tick interval "${u}${O}" would generate ${H} ticks, which exceeds the maximum allowed (${ke}). This may indicate an invalid date or time range. Skipping custom tick interval.`);
            else switch (O) {
              case "millisecond":
                o.ticks(At.every(u));
                break;
              case "second":
                o.ticks(vt.every(u));
                break;
              case "minute":
                o.ticks(Nt.every(u));
                break;
              case "hour":
                o.ticks(Pt.every(u));
                break;
              case "day":
                o.ticks(xt.every(u));
                break;
              case "week":
                o.ticks(Ke[h].every(u));
                break;
              case "month":
                o.ticks(Vt.every(u));
            }
          }
        }
        if (J.append("g").attr("class", "grid").attr("transform", "translate(" + m + ", " + (f - 50) + ")").call(o).selectAll("text").style("text-anchor", "middle").attr("fill", "#000").attr("stroke", "none").attr("font-size", 10).attr("dy", "1em"), r.db.topAxisEnabled() || i.topAxis) {
          let u = sr(L).tickSize(-f + T + i.gridLineStartPadding).tickFormat(ee($));
          if (z !== null) {
            const O = parseInt(z[1], 10);
            if (isNaN(O) || O <= 0) ft.warn(`Invalid tick interval value: "${z[1]}". Skipping custom tick interval.`);
            else {
              const h = z[2], S = r.db.getWeekday() || i.weekday, H = L.domain();
              if (K(H[0], H[1], O, h) <= ke) switch (h) {
                case "millisecond":
                  u.ticks(At.every(O));
                  break;
                case "second":
                  u.ticks(vt.every(O));
                  break;
                case "minute":
                  u.ticks(Nt.every(O));
                  break;
                case "hour":
                  u.ticks(Pt.every(O));
                  break;
                case "day":
                  u.ticks(xt.every(O));
                  break;
                case "week":
                  u.ticks(Ke[S].every(O));
                  break;
                case "month":
                  u.ticks(Vt.every(O));
              }
            }
          }
          J.append("g").attr("class", "grid").attr("transform", "translate(" + m + ", " + T + ")").call(u).selectAll("text").style("text-anchor", "middle").attr("fill", "#000").attr("stroke", "none").attr("font-size", 10);
        }
      }
      y(_, "makeGrid");
      function Y(m, T) {
        let a = 0;
        const f = Object.keys(p).map((l) => [l, p[l]]);
        J.append("g").selectAll("text").data(f).enter().append(function(l) {
          const d = l[0].split(On.lineBreakRegex), $ = -(d.length - 1) / 2, o = w.createElementNS("http://www.w3.org/2000/svg", "text");
          o.setAttribute("dy", $ + "em");
          for (const [z, u] of d.entries()) {
            const O = w.createElementNS("http://www.w3.org/2000/svg", "tspan");
            O.setAttribute("alignment-baseline", "central"), O.setAttribute("x", "10"), z > 0 && O.setAttribute("dy", "1em"), O.textContent = u, o.appendChild(O);
          }
          return o;
        }).attr("x", 10).attr("y", function(l, d) {
          if (d > 0) for (let $ = 0; $ < d; $++)
            return a += f[d - 1][1], l[1] * m / 2 + a * m + T;
          else return l[1] * m / 2 + T;
        }).attr("font-size", i.sectionFontSize).attr("class", function(l) {
          for (const [d, $] of D.entries()) if (l[0] === $) return "sectionTitle sectionTitle" + d % i.numberSectionStyles;
          return "sectionTitle";
        });
      }
      y(Y, "vertLabels");
      function x(m, T, a, f) {
        const l = r.db.getTodayMarker();
        if (l === "off") return;
        const d = J.append("g").attr("class", "today"), $ = /* @__PURE__ */ new Date(), o = d.append("line");
        o.attr("x1", L($) + m).attr("x2", L($) + m).attr("y1", i.titleTopMargin).attr("y2", f - i.titleTopMargin).attr("class", "today"), l !== "" && o.attr("style", l.replace(/,/g, ";"));
      }
      y(x, "drawToday");
      function k(m) {
        const T = {}, a = [];
        for (let f = 0, l = m.length; f < l; ++f) Object.prototype.hasOwnProperty.call(T, m[f]) || (T[m[f]] = !0, a.push(m[f]));
        return a;
      }
      y(k, "checkUnique");
    }, "draw")
  },
  styles: /* @__PURE__ */ y((t) => `
  .mermaid-main-font {
        font-family: ${t.fontFamily};
  }

  .exclude-range {
    fill: ${t.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${t.sectionBkgColor};
  }

  .section2 {
    fill: ${t.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${t.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${t.titleColor};
  }

  .sectionTitle1 {
    fill: ${t.titleColor};
  }

  .sectionTitle2 {
    fill: ${t.titleColor};
  }

  .sectionTitle3 {
    fill: ${t.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    font-family: ${t.fontFamily};
  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${t.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
  }

  .grid .tick text {
    font-family: ${t.fontFamily};
    fill: ${t.textColor};
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${t.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideRight {
    fill: ${t.taskTextDarkColor};
    text-anchor: start;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideLeft {
    fill: ${t.taskTextDarkColor};
    text-anchor: end;
  }


  /* Special case clickable */

  .task.clickable {
    cursor: pointer;
  }

  .taskText.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }


  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${t.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${t.taskBkgColor};
    stroke: ${t.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${t.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${t.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${t.activeTaskBkgColor};
    stroke: ${t.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${t.doneTaskBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  /* Done task text displayed outside the bar sits against the diagram background,
     not against the done-task bar, so it must use the outside/contrast color. */
  .doneText0.taskTextOutsideLeft,
  .doneText0.taskTextOutsideRight,
  .doneText1.taskTextOutsideLeft,
  .doneText1.taskTextOutsideRight,
  .doneText2.taskTextOutsideLeft,
  .doneText2.taskTextOutsideRight,
  .doneText3.taskTextOutsideLeft,
  .doneText3.taskTextOutsideRight {
    fill: ${t.taskTextOutsideColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  /* Done-crit task text outside the bar — same reasoning as doneText above. */
  .doneCritText0.taskTextOutsideLeft,
  .doneCritText0.taskTextOutsideRight,
  .doneCritText1.taskTextOutsideLeft,
  .doneCritText1.taskTextOutsideRight,
  .doneCritText2.taskTextOutsideLeft,
  .doneCritText2.taskTextOutsideRight,
  .doneCritText3.taskTextOutsideLeft,
  .doneCritText3.taskTextOutsideRight {
    fill: ${t.taskTextOutsideColor} !important;
  }

  .vert {
    stroke: ${t.vertLineColor};
  }

  .vertText {
    font-size: 15px;
    text-anchor: middle;
    fill: ${t.vertLineColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.titleColor || t.textColor};
    font-family: ${t.fontFamily};
  }
`, "getStyles")
};
export {
  Cs as diagram
};
