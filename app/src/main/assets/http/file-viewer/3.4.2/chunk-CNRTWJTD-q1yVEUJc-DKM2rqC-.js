import { n, a as c, R as g } from "./engine-Cqwba5Lg.js";
var $ = /* @__PURE__ */ n((t, i, e, o) => {
  t.attr("class", e);
  const { width: h, height: r, x: d, y: s } = w(t, i);
  c(t, r, h, o);
  const a = x(d, s, h, r, i);
  t.attr("viewBox", a), g.debug(`viewBox configured: ${a} with padding: ${i}`);
}, "setupViewPortForSVG"), w = /* @__PURE__ */ n((t, i) => {
  const e = t.node()?.getBBox() || {
    width: 0,
    height: 0,
    x: 0,
    y: 0
  };
  return {
    width: e.width + i * 2,
    height: e.height + i * 2,
    x: e.x,
    y: e.y
  };
}, "calculateDimensionsWithPadding"), x = /* @__PURE__ */ n((t, i, e, o, h) => `${t - h} ${i - h} ${e} ${o}`, "createViewBox");
export {
  $ as l
};
