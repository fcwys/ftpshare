import { t as at } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { B as nt, b as rt, k as it, T as lt, F as st, S as ot, n as u, R as L, u as ct, I as ut, a8 as pt, a9 as dt, a as gt, v as ht, J as ft, aa as $, ab as mt, ac as E } from "./engine-Cqwba5Lg.js";
import { h as wt } from "./ordinal-eSEgEyfm-C1v7dl7W.js";
import { v as Q } from "./arc-Cwuk88LN-DZXRiAdK.js";
import { j as xt } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
function yt(t, n) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function vt(t) {
  return t;
}
function St() {
  var t = vt, n = yt, m = null, o = $(0), c = $(E), T = $(0);
  function r(e) {
    var l, w = (e = mt(e)).length, x, A, b = 0, d = new Array(w), i = new Array(w), y = +o.apply(this, arguments), D = Math.min(E, Math.max(-E, c.apply(this, arguments) - y)), k, F = Math.min(Math.abs(D) / w, T.apply(this, arguments)), g = F * (D < 0 ? -1 : 1), v;
    for (l = 0; l < w; ++l) (v = i[d[l] = l] = +t(e[l], l, e)) > 0 && (b += v);
    for (n != null ? d.sort(function(M, h) {
      return n(i[M], i[h]);
    }) : m != null && d.sort(function(M, h) {
      return m(e[M], e[h]);
    }), l = 0, A = b ? (D - w * g) / b : 0; l < w; ++l, y = k) x = d[l], v = i[x], k = y + (v > 0 ? v * A : 0) + g, i[x] = {
      data: e[x],
      index: l,
      value: v,
      startAngle: y,
      endAngle: k,
      padAngle: F
    };
    return i;
  }
  return r.value = function(e) {
    return arguments.length ? (t = typeof e == "function" ? e : $(+e), r) : t;
  }, r.sortValues = function(e) {
    return arguments.length ? (n = e, m = null, r) : n;
  }, r.sort = function(e) {
    return arguments.length ? (m = e, n = null, r) : m;
  }, r.startAngle = function(e) {
    return arguments.length ? (o = typeof e == "function" ? e : $(+e), r) : o;
  }, r.endAngle = function(e) {
    return arguments.length ? (c = typeof e == "function" ? e : $(+e), r) : c;
  }, r.padAngle = function(e) {
    return arguments.length ? (T = typeof e == "function" ? e : $(+e), r) : T;
  }, r;
}
var bt = ft.pie, V = {
  sections: /* @__PURE__ */ new Map(),
  showData: !1
}, R = V.sections, I = V.showData, $t = structuredClone(bt), U = {
  getConfig: /* @__PURE__ */ u(() => structuredClone($t), "getConfig"),
  clear: /* @__PURE__ */ u(() => {
    R = /* @__PURE__ */ new Map(), I = V.showData, ht();
  }, "clear"),
  setDiagramTitle: ot,
  getDiagramTitle: st,
  setAccTitle: lt,
  getAccTitle: it,
  setAccDescription: rt,
  getAccDescription: nt,
  addSection: /* @__PURE__ */ u(({ label: t, value: n }) => {
    if (n < 0) throw new Error(`"${t}" has invalid value: ${n}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);
    R.has(t) || (R.set(t, n), L.debug(`added new section: ${t}, with value: ${n}`));
  }, "addSection"),
  getSections: /* @__PURE__ */ u(() => R, "getSections"),
  setShowData: /* @__PURE__ */ u((t) => {
    I = t;
  }, "setShowData"),
  getShowData: /* @__PURE__ */ u(() => I, "getShowData")
}, Tt = /* @__PURE__ */ u((t, n) => {
  at(t, n), n.setShowData(t.showData), t.sections.map(n.addSection);
}, "populateDb"), At = { parse: /* @__PURE__ */ u(async (t) => {
  const n = await xt("pie", t);
  L.debug(n), Tt(n, U);
}, "parse") }, kt = /* @__PURE__ */ u((t) => `
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`, "getStyles"), Ct = /* @__PURE__ */ u((t) => {
  const n = [...t.values()].reduce((o, c) => o + c, 0), m = [...t.entries()].map(([o, c]) => ({
    label: o,
    value: c
  })).filter((o) => o.value / n * 100 >= 1);
  return St().value((o) => o.value).sort(null)(m);
}, "createPieArcs"), Pt = {
  parser: At,
  db: U,
  renderer: { draw: /* @__PURE__ */ u((t, n, m, o) => {
    L.debug(`rendering pie chart
` + t);
    const c = o.db, T = ct(), r = ut(c.getConfig(), T.pie), e = 40, l = 18, w = 4, x = 450, A = x, b = pt(n), d = b.append("g");
    d.attr("transform", "translate(225,225)");
    const { themeVariables: i } = T;
    let [y] = dt(i.pieOuterStrokeWidth);
    y ?? (y = 2);
    const D = r.legendPosition, k = r.textPosition, F = r.donutHole > 0 && r.donutHole <= 0.9 ? r.donutHole : 0, g = Math.min(A, x) / 2 - e, v = Q().innerRadius(F * g).outerRadius(g), M = Q().innerRadius(g * k).outerRadius(g * k), h = d.append("g");
    h.append("circle").attr("cx", 0).attr("cy", 0).attr("r", g + y / 2).attr("class", "pieOuterCircle");
    const z = c.getSections(), X = Ct(z), Y = [
      i.pie1,
      i.pie2,
      i.pie3,
      i.pie4,
      i.pie5,
      i.pie6,
      i.pie7,
      i.pie8,
      i.pie9,
      i.pie10,
      i.pie11,
      i.pie12
    ];
    let H = 0;
    z.forEach((a) => {
      H += a;
    });
    const q = X.filter((a) => (a.data.value / H * 100).toFixed(0) !== "0"), B = wt(Y).domain([...z.keys()]);
    h.selectAll("mySlices").data(q).enter().append("path").attr("d", v).attr("fill", (a) => B(a.data.label)).attr("class", (a) => {
      let s = "pieCircle";
      return r.highlightSlice === "hover" ? s += " highlightedOnHover" : r.highlightSlice === a.data.label && (s += " highlighted"), s;
    }), h.selectAll("mySlices").data(q).enter().append("text").text((a) => (a.data.value / H * 100).toFixed(0) + "%").attr("transform", (a) => "translate(" + M.centroid(a) + ")").style("text-anchor", "middle").attr("class", "slice");
    const _ = d.append("text").text(c.getDiagramTitle()).attr("x", 0).attr("y", -200).attr("class", "pieTitleText"), O = [...z.entries()].map(([a, s]) => ({
      label: a,
      value: s
    })), S = d.selectAll(".legend").data(O).enter().append("g").attr("class", "legend");
    S.append("rect").attr("width", l).attr("height", l).style("fill", (a) => B(a.label)).style("stroke", (a) => B(a.label)), S.append("text").attr("x", 22).attr("y", 14).text((a) => c.getShowData() ? `${a.label} [${a.value}]` : a.label);
    const C = Math.max(...S.selectAll("text").nodes().map((a) => a?.getBoundingClientRect().width ?? 0));
    let P = x, N = 490;
    const p = 22, W = O.length * p;
    switch (D) {
      case "center":
        S.attr("transform", (a, s) => {
          const f = p * O.length / 2, j = -C / 2 - 22, et = s * p - f;
          return "translate(" + j + "," + et + ")";
        });
        break;
      case "top":
        P += W, S.attr("transform", (a, s) => {
          const f = g;
          return `translate(${-C / 2 - 22}, ${s * p - f})`;
        }), h.attr("transform", () => `translate(0, ${W + p})`);
        break;
      case "bottom":
        P += W, S.attr("transform", (a, s) => {
          const f = -C / 2 - 22, j = s * p - -207;
          return "translate(" + f + "," + j + ")";
        });
        break;
      case "left":
        N += 22 + C, S.attr("transform", (a, s) => {
          const f = p * O.length / 2;
          return "translate(-207," + (s * p - f) + ")";
        }), h.attr("transform", () => `translate(${C + l + w}, 0)`);
        break;
      default:
        N += 22 + C, S.attr("transform", (a, s) => {
          const f = p * O.length / 2;
          return "translate(216," + (s * p - f) + ")";
        });
    }
    const J = _.node()?.getBoundingClientRect().width ?? 0, Z = A / 2 - J / 2, tt = A / 2 + J / 2, G = Math.min(0, Z), K = Math.max(N, tt) - G;
    b.attr("viewBox", `${G} 0 ${K} ${P}`), gt(b, P, K, r.useMaxWidth);
  }, "draw") },
  styles: kt
};
export {
  Pt as diagram
};
