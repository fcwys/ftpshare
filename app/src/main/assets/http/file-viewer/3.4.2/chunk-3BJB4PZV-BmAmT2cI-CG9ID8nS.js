import { n as a } from "./engine-Cqwba5Lg.js";
var f = /* @__PURE__ */ a((r, n, o) => {
  const t = /* @__PURE__ */ new Set();
  let e = n;
  for (; e !== void 0 && !t.has(e); ) {
    if (e === r) return !0;
    t.add(e), e = o(e);
  }
  return !1;
}, "wouldCreateContainmentCycle");
export {
  f as d
};
