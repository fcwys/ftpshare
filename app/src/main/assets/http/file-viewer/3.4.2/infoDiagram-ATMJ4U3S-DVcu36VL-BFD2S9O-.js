import { n as e, R as s, a8 as o, a as d } from "./engine-Cqwba5Lg.js";
import { j as i } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var p = { parse: /* @__PURE__ */ e(async (r) => {
  const a = await i("info", r);
  s.debug(a);
}, "parse") }, g = { version: "12.4.1" }, c = {
  parser: p,
  db: { getVersion: /* @__PURE__ */ e(() => g.version, "getVersion") },
  renderer: { draw: /* @__PURE__ */ e((r, a, n) => {
    s.debug(`rendering info diagram
` + r);
    const t = o(a);
    d(t, 100, 400, !0), t.append("g").append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${n}`);
  }, "draw") }
};
export {
  c as diagram
};
