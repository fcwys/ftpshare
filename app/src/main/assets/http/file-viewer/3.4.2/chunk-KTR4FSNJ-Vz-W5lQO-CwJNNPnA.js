import { n as c } from "./engine-Cqwba5Lg.js";
function u(i) {
  const n = /* @__PURE__ */ new WeakMap();
  function e(r) {
    if (r === null || typeof r != "object") return r;
    const s = n.get(r);
    if (s !== void 0) return s;
    if (Array.isArray(r)) {
      const o = new Array(r.length);
      return n.set(r, o), r.forEach((f, p) => {
        o[p] = e(f);
      }), o;
    }
    const t = {};
    n.set(r, t);
    for (const o of Object.keys(r))
      o === "__proto__" || o === "constructor" || o === "prototype" || (t[o] = e(r[o]));
    return t;
  }
  return c(e, "sanitize"), e(i);
}
c(u, "stripPrototypeKeys");
export {
  u as y
};
