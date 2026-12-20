import { t as S } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { b as I, B as F, F as E, S as R, k as P, T as z, n as c, a8 as B, v as j, R as b, I as y, E as C, J as D, ap as G, a as V } from "./engine-Cqwba5Lg.js";
import { j as W } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var h = {
  showLegend: !0,
  ticks: 5,
  max: null,
  min: 0,
  graticule: "circle"
}, v = 32, M = {
  axes: [],
  curves: [],
  options: h
}, p = structuredClone(M), J = D.radar, N = /* @__PURE__ */ c(() => y({
  ...J,
  ...C().radar
}), "getConfig"), k = /* @__PURE__ */ c(() => p.axes, "getAxes"), U = /* @__PURE__ */ c(() => p.curves, "getCurves"), Z = /* @__PURE__ */ c(() => p.options, "getOptions"), _ = /* @__PURE__ */ c((a) => {
  p.axes = a.map((t) => ({
    name: t.name,
    label: t.label ?? t.name
  }));
}, "setAxes"), q = /* @__PURE__ */ c((a) => {
  p.curves = a.map((t) => ({
    name: t.name,
    label: t.label ?? t.name,
    entries: H(t.entries)
  }));
}, "setCurves"), H = /* @__PURE__ */ c((a) => {
  if (a[0].axis == null) return a.map((e) => e.value);
  const t = k();
  if (t.length === 0) throw new Error("Axes must be populated before curves for reference entries");
  return t.map((e) => {
    const r = a.find((s) => s.axis?.$refText === e.name);
    if (r === void 0) throw new Error("Missing entry for axis " + e.label);
    return r.value;
  });
}, "computeCurveEntries"), m = {
  getAxes: k,
  getCurves: U,
  getOptions: Z,
  setAxes: _,
  setCurves: q,
  setOptions: /* @__PURE__ */ c((a) => {
    const t = a.reduce((e, r) => (e[r.name] = r, e), {});
    p.options = {
      showLegend: t.showLegend?.value ?? h.showLegend,
      ticks: t.ticks?.value ?? h.ticks,
      max: t.max?.value ?? h.max,
      min: t.min?.value ?? h.min,
      graticule: t.graticule?.value ?? h.graticule
    }, p.options.ticks > v && (b.warn(`Radar diagram ticks (${p.options.ticks}) exceeds maximum allowed (${v}). Using ${v} instead.`), p.options.ticks = v);
  }, "setOptions"),
  getConfig: N,
  clear: /* @__PURE__ */ c(() => {
    j(), p = structuredClone(M);
  }, "clear"),
  setAccTitle: z,
  getAccTitle: P,
  setDiagramTitle: R,
  getDiagramTitle: E,
  getAccDescription: F,
  setAccDescription: I
}, K = /* @__PURE__ */ c((a) => {
  S(a, m);
  const { axes: t, curves: e, options: r } = a;
  m.setAxes(t), m.setCurves(e), m.setOptions(r);
}, "populate"), Q = { parse: /* @__PURE__ */ c(async (a) => {
  const t = await W("radar", a);
  b.debug(t), K(t);
}, "parse") }, X = /* @__PURE__ */ c((a, t, e, r) => {
  const s = r.db, o = s.getAxes(), l = s.getCurves(), i = s.getOptions(), n = s.getConfig(), d = s.getDiagramTitle(), g = Y(B(t), n), u = i.max ?? Math.max(...l.map((f) => Math.max(...f.entries))), x = i.min, $ = Math.min(n.width, n.height) / 2;
  tt(g, o, $, i.ticks, i.graticule), et(g, o, $, n), L(g, o, l, x, u, i.graticule, n), O(g, l, i.showLegend, n), g.append("text").attr("class", "radarTitle").text(d).attr("x", 0).attr("y", -n.height / 2 - n.marginTop);
}, "draw"), Y = /* @__PURE__ */ c((a, t) => {
  const e = t.width + t.marginLeft + t.marginRight, r = t.height + t.marginTop + t.marginBottom, s = {
    x: t.marginLeft + t.width / 2,
    y: t.marginTop + t.height / 2
  };
  return V(a, r, e, t.useMaxWidth ?? !0), a.attr("viewBox", `0 0 ${e} ${r}`).attr("overflow", "visible"), a.append("g").attr("transform", `translate(${s.x}, ${s.y})`);
}, "drawFrame"), tt = /* @__PURE__ */ c((a, t, e, r, s) => {
  if (s === "circle") for (let o = 0; o < r; o++) {
    const l = e * (o + 1) / r;
    a.append("circle").attr("r", l).attr("class", "radarGraticule");
  }
  else if (s === "polygon") {
    const o = t.length;
    for (let l = 0; l < r; l++) {
      const i = e * (l + 1) / r, n = t.map((d, g) => {
        const u = 2 * g * Math.PI / o - Math.PI / 2;
        return `${i * Math.cos(u)},${i * Math.sin(u)}`;
      }).join(" ");
      a.append("polygon").attr("points", n).attr("class", "radarGraticule");
    }
  }
}, "drawGraticule"), et = /* @__PURE__ */ c((a, t, e, r) => {
  const s = t.length;
  for (let o = 0; o < s; o++) {
    const l = t[o].label, i = 2 * o * Math.PI / s - Math.PI / 2, n = Math.cos(i), d = Math.sin(i);
    a.append("line").attr("x1", 0).attr("y1", 0).attr("x2", e * r.axisScaleFactor * n).attr("y2", e * r.axisScaleFactor * d).attr("class", "radarAxisLine");
    const g = n > 0.01 ? "start" : n < -0.01 ? "end" : "middle", u = d > 0.01 ? "hanging" : d < -0.01 ? "auto" : "central", x = 4;
    a.append("text").text(l).attr("x", e * r.axisLabelFactor * n + x * n).attr("y", e * r.axisLabelFactor * d + x * d).attr("text-anchor", g).attr("dominant-baseline", u).attr("class", "radarAxisLabel");
  }
}, "drawAxes");
function L(a, t, e, r, s, o, l) {
  const i = t.length, n = Math.min(l.width, l.height) / 2;
  e.forEach((d, g) => {
    if (d.entries.length !== i) return;
    const u = d.entries.map((x, $) => {
      const f = 2 * Math.PI * $ / i - Math.PI / 2, w = T(x, r, s, n);
      return {
        x: w * Math.cos(f),
        y: w * Math.sin(f)
      };
    });
    o === "circle" ? a.append("path").attr("d", A(u, l.curveTension)).attr("class", `radarCurve-${g}`) : o === "polygon" && a.append("polygon").attr("points", u.map((x) => `${x.x},${x.y}`).join(" ")).attr("class", `radarCurve-${g}`);
  });
}
c(L, "drawCurves");
function T(a, t, e, r) {
  return r * (Math.min(Math.max(a, t), e) - t) / (e - t);
}
c(T, "relativeRadius");
function A(a, t) {
  const e = a.length;
  let r = `M${a[0].x},${a[0].y}`;
  for (let s = 0; s < e; s++) {
    const o = a[(s - 1 + e) % e], l = a[s], i = a[(s + 1) % e], n = a[(s + 2) % e], d = {
      x: l.x + (i.x - o.x) * t,
      y: l.y + (i.y - o.y) * t
    }, g = {
      x: i.x - (n.x - l.x) * t,
      y: i.y - (n.y - l.y) * t
    };
    r += ` C${d.x},${d.y} ${g.x},${g.y} ${i.x},${i.y}`;
  }
  return `${r} Z`;
}
c(A, "closedRoundCurve");
function O(a, t, e, r) {
  if (!e) return;
  const s = (r.width / 2 + r.marginRight) * 3 / 4, o = -(r.height / 2 + r.marginTop) * 3 / 4, l = 20;
  t.forEach((i, n) => {
    const d = a.append("g").attr("transform", `translate(${s}, ${o + n * l})`);
    d.append("rect").attr("width", 12).attr("height", 12).attr("class", `radarLegendBox-${n}`), d.append("text").attr("x", 16).attr("y", 0).attr("class", "radarLegendText").text(i.label);
  });
}
c(O, "drawLegend");
var at = { draw: X }, rt = /* @__PURE__ */ c((a, t) => {
  let e = "";
  for (let r = 0; r < a.THEME_COLOR_LIMIT; r++) {
    const s = a[`cScale${r}`];
    e += `
		.radarCurve-${r} {
			color: ${s};
			fill: ${s};
			fill-opacity: ${t.curveOpacity};
			stroke: ${s};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${s};
			fill-opacity: ${t.curveOpacity};
			stroke: ${s};
		}
		`;
  }
  return e;
}, "genIndexStyles"), st = /* @__PURE__ */ c((a) => {
  const t = G(), e = C(), r = y(t, e.themeVariables);
  return {
    themeVariables: r,
    radarOptions: y(r.radar, a)
  };
}, "buildRadarStyleOptions"), lt = {
  parser: Q,
  db: m,
  renderer: at,
  styles: /* @__PURE__ */ c(({ radar: a } = {}) => {
    const { themeVariables: t, radarOptions: e } = st(a);
    return `
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${e.axisColor};
		stroke-width: ${e.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${e.axisLabelFontSize}px;
		color: ${e.axisColor};
	}
	.radarGraticule {
		fill: ${e.graticuleColor};
		fill-opacity: ${e.graticuleOpacity};
		stroke: ${e.graticuleColor};
		stroke-width: ${e.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${e.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${rt(t, e)}
	`;
  }, "styles")
};
export {
  lt as diagram
};
