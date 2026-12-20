import { a3 as m, a4 as x, a5 as w, a6 as d, a7 as $ } from "./engine-Cqwba5Lg.js";
import { a as q } from "./init-Duxce5aI-BbrMxh3X.js";
import { $ as D, o as V, e as j, a as z, r as O, n as T } from "./d3-format-CeQs0xo9-D_YpGW6B.js";
function p(t, n) {
  return t == null || n == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function U(t, n) {
  return t == null || n == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function b(t) {
  let n, u, e;
  t.length !== 2 ? (n = p, u = (i, c) => p(t(i), c), e = (i, c) => t(i) - c) : (n = t === p || t === U ? t : _, u = t, e = t);
  function o(i, c, r = 0, h = i.length) {
    if (r < h) {
      if (n(c, c) !== 0) return h;
      do {
        const l = r + h >>> 1;
        u(i[l], c) < 0 ? r = l + 1 : h = l;
      } while (r < h);
    }
    return r;
  }
  function f(i, c, r = 0, h = i.length) {
    if (r < h) {
      if (n(c, c) !== 0) return h;
      do {
        const l = r + h >>> 1;
        u(i[l], c) <= 0 ? r = l + 1 : h = l;
      } while (r < h);
    }
    return r;
  }
  function a(i, c, r = 0, h = i.length) {
    const l = o(i, c, r, h - 1);
    return l > r && e(i[l - 1], c) > -e(i[l], c) ? l - 1 : l;
  }
  return {
    left: o,
    center: a,
    right: f
  };
}
function _() {
  return 0;
}
function B(t) {
  return t === null ? NaN : +t;
}
var C = b(p), E = C.right;
b(B).center;
var F = Math.sqrt(50), G = Math.sqrt(10), H = Math.sqrt(2);
function M(t, n, u) {
  const e = (n - t) / Math.max(0, u), o = Math.floor(Math.log10(e)), f = e / Math.pow(10, o), a = f >= F ? 10 : f >= G ? 5 : f >= H ? 2 : 1;
  let i, c, r;
  return o < 0 ? (r = Math.pow(10, -o) / a, i = Math.round(t * r), c = Math.round(n * r), i / r < t && ++i, c / r > n && --c, r = -r) : (r = Math.pow(10, o) * a, i = Math.round(t / r), c = Math.round(n / r), i * r < t && ++i, c * r > n && --c), c < i && 0.5 <= u && u < 2 ? M(t, n, u * 2) : [
    i,
    c,
    r
  ];
}
function J(t, n, u) {
  if (n = +n, t = +t, u = +u, !(u > 0)) return [];
  if (t === n) return [t];
  const e = n < t, [o, f, a] = e ? M(n, t, u) : M(t, n, u);
  if (!(f >= o)) return [];
  const i = f - o + 1, c = new Array(i);
  if (e)
    if (a < 0) for (let r = 0; r < i; ++r) c[r] = (f - r) / -a;
    else for (let r = 0; r < i; ++r) c[r] = (f - r) * a;
  else if (a < 0) for (let r = 0; r < i; ++r) c[r] = (o + r) / -a;
  else for (let r = 0; r < i; ++r) c[r] = (o + r) * a;
  return c;
}
function v(t, n, u) {
  return n = +n, t = +t, u = +u, M(t, n, u)[2];
}
function K(t, n, u) {
  n = +n, t = +t, u = +u;
  const e = n < t, o = e ? v(n, t, u) : v(t, n, u);
  return (e ? -1 : 1) * (o < 0 ? 1 / -o : o);
}
function L(t, n) {
  n || (n = []);
  var u = t ? Math.min(n.length, t.length) : 0, e = n.slice(), o;
  return function(f) {
    for (o = 0; o < u; ++o) e[o] = t[o] * (1 - f) + n[o] * f;
    return e;
  };
}
function Q(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function R(t, n) {
  for (var u = n ? n.length : 0, e = t ? Math.min(u, t.length) : 0, o = new Array(e), f = new Array(u), a = 0; a < e; ++a) o[a] = y(t[a], n[a]);
  for (; a < u; ++a) f[a] = n[a];
  return function(i) {
    for (a = 0; a < e; ++a) f[a] = o[a](i);
    return f;
  };
}
function S(t, n) {
  var u = /* @__PURE__ */ new Date();
  return t = +t, n = +n, function(e) {
    return u.setTime(t * (1 - e) + n * e), u;
  };
}
function W(t, n) {
  var u = {}, e = {}, o;
  (t === null || typeof t != "object") && (t = {}), (n === null || typeof n != "object") && (n = {});
  for (o in n) o in t ? u[o] = y(t[o], n[o]) : e[o] = n[o];
  return function(f) {
    for (o in u) e[o] = u[o](f);
    return e;
  };
}
function y(t, n) {
  var u = typeof n, e;
  return n == null || u === "boolean" ? x(n) : (u === "number" ? m : u === "string" ? (e = w(n)) ? (n = e, d) : $ : n instanceof w ? d : n instanceof Date ? S : Q(n) ? L : Array.isArray(n) ? R : typeof n.valueOf != "function" && typeof n.toString != "function" || isNaN(n) ? W : m)(t, n);
}
function X(t, n) {
  return t = +t, n = +n, function(u) {
    return Math.round(t * (1 - u) + n * u);
  };
}
function Y(t) {
  return function() {
    return t;
  };
}
function Z(t) {
  return +t;
}
var A = [0, 1];
function g(t) {
  return t;
}
function N(t, n) {
  return (n -= t = +t) ? function(u) {
    return (u - t) / n;
  } : Y(isNaN(n) ? NaN : 0.5);
}
function I(t, n) {
  var u;
  return t > n && (u = t, t = n, n = u), function(e) {
    return Math.max(t, Math.min(n, e));
  };
}
function P(t, n, u) {
  var e = t[0], o = t[1], f = n[0], a = n[1];
  return o < e ? (e = N(o, e), f = u(a, f)) : (e = N(e, o), f = u(f, a)), function(i) {
    return f(e(i));
  };
}
function tt(t, n, u) {
  var e = Math.min(t.length, n.length) - 1, o = new Array(e), f = new Array(e), a = -1;
  for (t[e] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++a < e; )
    o[a] = N(t[a], t[a + 1]), f[a] = u(n[a], n[a + 1]);
  return function(i) {
    var c = E(t, i, 1, e) - 1;
    return f[c](o[c](i));
  };
}
function nt(t, n) {
  return n.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown());
}
function et() {
  var t = A, n = A, u = y, e, o, f, a = g, i, c, r;
  function h() {
    var s = Math.min(t.length, n.length);
    return a !== g && (a = I(t[0], t[s - 1])), i = s > 2 ? tt : P, c = r = null, l;
  }
  function l(s) {
    return s == null || isNaN(s = +s) ? f : (c || (c = i(t.map(e), n, u)))(e(a(s)));
  }
  return l.invert = function(s) {
    return a(o((r || (r = i(n, t.map(e), m)))(s)));
  }, l.domain = function(s) {
    return arguments.length ? (t = Array.from(s, Z), h()) : t.slice();
  }, l.range = function(s) {
    return arguments.length ? (n = Array.from(s), h()) : n.slice();
  }, l.rangeRound = function(s) {
    return n = Array.from(s), u = X, h();
  }, l.clamp = function(s) {
    return arguments.length ? (a = s ? !0 : g, h()) : a !== g;
  }, l.interpolate = function(s) {
    return arguments.length ? (u = s, h()) : u;
  }, l.unknown = function(s) {
    return arguments.length ? (f = s, l) : f;
  }, function(s, k) {
    return e = s, o = k, h();
  };
}
function rt() {
  return et()(g, g);
}
function ut(t, n, u, e) {
  var o = K(t, n, u), f;
  switch (e = D(e ?? ",f"), e.type) {
    case "s":
      var a = Math.max(Math.abs(t), Math.abs(n));
      return e.precision == null && !isNaN(f = z(o, a)) && (e.precision = f), O(e, a);
    case "":
    case "e":
    case "g":
    case "p":
    case "r":
      e.precision == null && !isNaN(f = j(o, Math.max(Math.abs(t), Math.abs(n)))) && (e.precision = f - (e.type === "e"));
      break;
    case "f":
    case "%":
      e.precision == null && !isNaN(f = V(o)) && (e.precision = f - (e.type === "%") * 2);
  }
  return T(e);
}
function ot(t) {
  var n = t.domain;
  return t.ticks = function(u) {
    var e = n();
    return J(e[0], e[e.length - 1], u ?? 10);
  }, t.tickFormat = function(u, e) {
    var o = n();
    return ut(o[0], o[o.length - 1], u ?? 10, e);
  }, t.nice = function(u) {
    u == null && (u = 10);
    var e = n(), o = 0, f = e.length - 1, a = e[o], i = e[f], c, r, h = 10;
    for (i < a && (r = a, a = i, i = r, r = o, o = f, f = r); h-- > 0; ) {
      if (r = v(a, i, u), r === c)
        return e[o] = a, e[f] = i, n(e);
      if (r > 0)
        a = Math.floor(a / r) * r, i = Math.ceil(i / r) * r;
      else if (r < 0)
        a = Math.ceil(a * r) / r, i = Math.floor(i * r) / r;
      else break;
      c = r;
    }
    return t;
  }, t;
}
function at() {
  var t = rt();
  return t.copy = function() {
    return nt(t, at());
  }, q.apply(t, arguments), ot(t);
}
export {
  b as A,
  K as H,
  at as f,
  nt as r,
  rt as t
};
