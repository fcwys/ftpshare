import { a as f } from "./init-Duxce5aI-BbrMxh3X.js";
var o = class extends Map {
  constructor(n, r = p) {
    if (super(), Object.defineProperties(this, {
      _intern: { value: /* @__PURE__ */ new Map() },
      _key: { value: r }
    }), n != null) for (const [t, e] of n) this.set(t, e);
  }
  get(n) {
    return super.get(c(this, n));
  }
  has(n) {
    return super.has(c(this, n));
  }
  set(n, r) {
    return super.set(l(this, n), r);
  }
  delete(n) {
    return super.delete(h(this, n));
  }
};
function c({ _intern: n, _key: r }, t) {
  const e = r(t);
  return n.has(e) ? n.get(e) : t;
}
function l({ _intern: n, _key: r }, t) {
  const e = r(t);
  return n.has(e) ? n.get(e) : (n.set(e, t), t);
}
function h({ _intern: n, _key: r }, t) {
  const e = r(t);
  return n.has(e) && (t = n.get(e), n.delete(e)), t;
}
function p(n) {
  return n !== null && typeof n == "object" ? n.valueOf() : n;
}
var a = /* @__PURE__ */ Symbol("implicit");
function g() {
  var n = new o(), r = [], t = [], e = a;
  function u(s) {
    let i = n.get(s);
    if (i === void 0) {
      if (e !== a) return e;
      n.set(s, i = r.push(s) - 1);
    }
    return t[i % t.length];
  }
  return u.domain = function(s) {
    if (!arguments.length) return r.slice();
    r = [], n = new o();
    for (const i of s)
      n.has(i) || n.set(i, r.push(i) - 1);
    return u;
  }, u.range = function(s) {
    return arguments.length ? (t = Array.from(s), u) : t.slice();
  }, u.unknown = function(s) {
    return arguments.length ? (e = s, u) : e;
  }, u.copy = function() {
    return g(r, t).unknown(e);
  }, f.apply(u, arguments), u;
}
export {
  g as h
};
