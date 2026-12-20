import { t as xt } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { b as ht, B as $t, F as gt, S as ut, k as bt, T as wt, n as i, R as G, a8 as Ct, a as kt, v as Dt, I as Z, E as _, J as Bt, ap as at } from "./engine-Cqwba5Lg.js";
import { j as At } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var rt = /* @__PURE__ */ i(() => ({
  domains: /* @__PURE__ */ new Map(),
  transitions: []
}), "createDefaultData"), H = rt(), q = {
  getDomains: /* @__PURE__ */ i(() => H.domains, "getDomains"),
  getTransitions: /* @__PURE__ */ i(() => H.transitions, "getTransitions"),
  setDomains: /* @__PURE__ */ i((t) => {
    if (t)
      for (const e of t) {
        const n = e.domain, a = (e.items ?? []).map((c) => ({ label: c.label }));
        H.domains.set(n, {
          name: n,
          items: a
        });
      }
  }, "setDomains"),
  setTransitions: /* @__PURE__ */ i((t) => {
    t && (H.transitions = t.filter((e) => e.from === e.to ? (G.warn(`Cynefin: self-loop transition on domain "${e.from}" is not meaningful and will be skipped.`), !1) : !0).map((e) => ({
      from: e.from,
      to: e.to,
      label: e.label || void 0
    })));
  }, "setTransitions"),
  getConfig: /* @__PURE__ */ i(() => Z({
    ...Bt.cynefin,
    ..._().cynefin
  }), "getConfig"),
  clear: /* @__PURE__ */ i(() => {
    Dt(), H = rt();
  }, "clear"),
  setAccTitle: wt,
  getAccTitle: bt,
  setDiagramTitle: ut,
  getDiagramTitle: gt,
  getAccDescription: $t,
  setAccDescription: ht
}, St = /* @__PURE__ */ i((t) => {
  xt(t, q), q.setDomains(t.domains), q.setTransitions(t.transitions);
}, "populate"), Tt = { parse: /* @__PURE__ */ i(async (t) => {
  const e = await At("cynefin", t);
  G.debug(e), St(e);
}, "parse") };
function O(t) {
  let e = t + 1831565813 | 0;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
i(O, "seededRandom");
function ot(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const a = t.charCodeAt(n);
    e = (e << 5) - e + a, e |= 0;
  }
  return e;
}
i(ot, "hashString");
function it(t, e) {
  return typeof t == "number" && Number.isFinite(t) && t !== 0 ? t : ot(e);
}
i(it, "resolveSeed");
function st(t, e, n, a) {
  const c = t / 2, p = a ?? t * 0.015, k = 7, P = e / k, d = [];
  for (let r = 0; r <= k; r++) {
    const m = O(n + r * 17) * p * 2 - p;
    d.push({
      x: c + m,
      y: r * P
    });
  }
  let D = `M${d[0].x},${d[0].y}`;
  for (let r = 0; r < d.length - 1; r++) {
    const m = d[r], s = d[r + 1], f = (m.y + s.y) / 2, b = r % 2 === 0 ? 1 : -1, h = p * 1.5 * b * O(n + r * 31 + 7), F = m.x + h, R = f, W = s.x - h;
    D += ` C${F},${R} ${W},${f} ${s.x},${s.y}`;
  }
  return D;
}
i(st, "generateFoldPath");
function ct(t, e, n, a) {
  const c = e / 2, p = a ?? e * 0.015, k = 7, P = t / k, d = [];
  for (let r = 0; r <= k; r++) {
    const m = O(n + r * 23) * p * 2 - p;
    d.push({
      x: r * P,
      y: c + m
    });
  }
  let D = `M${d[0].x},${d[0].y}`;
  for (let r = 0; r < d.length - 1; r++) {
    const m = d[r], s = d[r + 1], f = (m.x + s.x) / 2, b = r % 2 === 0 ? 1 : -1, h = p * 1.5 * b * O(n + r * 37 + 11), F = f, R = m.y + h, W = f, E = s.y - h;
    D += ` C${F},${R} ${W},${E} ${s.x},${s.y}`;
  }
  return D;
}
i(ct, "generateHorizontalBoundary");
function lt(t, e) {
  const n = t / 2, a = e * 0.5, c = e, p = t * 0.03;
  return [
    `M${n},${a}`,
    `C${n + p},${a + (c - a) * 0.2}`,
    `${n - p * 1.5},${a + (c - a) * 0.55}`,
    `${n + p * 0.5},${a + (c - a) * 0.75}`,
    `C${n - p},${a + (c - a) * 0.85}`,
    `${n + p * 0.3},${a + (c - a) * 0.95}`,
    `${n},${c}`
  ].join(" ");
}
i(lt, "generateCliffPath");
function dt(t, e, n, a) {
  return [
    `M${t - n},${e}`,
    `A${n},${a} 0 1,1 ${t + n},${e}`,
    `A${n},${a} 0 1,1 ${t - n},${e}`,
    "Z"
  ].join(" ");
}
i(dt, "generateConfusionPath");
var nt = {
  complex: {
    model: "Probe → Sense → Respond",
    practice: "Emergent Practices"
  },
  complicated: {
    model: "Sense → Analyse → Respond",
    practice: "Good Practices"
  },
  clear: {
    model: "Sense → Categorise → Respond",
    practice: "Best Practices"
  },
  chaotic: {
    model: "Act → Sense → Respond",
    practice: "Novel Practices"
  },
  confusion: {
    model: "",
    practice: "Disorder"
  }
}, zt = /* @__PURE__ */ i((t, e) => {
  const n = t / 2, a = e / 2;
  return {
    complex: {
      cx: n / 2,
      cy: a / 2,
      x: 0,
      y: 0,
      w: n,
      h: a
    },
    complicated: {
      cx: n + n / 2,
      cy: a / 2,
      x: n,
      y: 0,
      w: n,
      h: a
    },
    chaotic: {
      cx: n / 2,
      cy: a + a / 2,
      x: 0,
      y: a,
      w: n,
      h: a
    },
    clear: {
      cx: n + n / 2,
      cy: a + a / 2,
      x: n,
      y: a,
      w: n,
      h: a
    },
    confusion: {
      cx: n,
      cy: a,
      x: n * 0.7,
      y: a * 0.7,
      w: n * 0.6,
      h: a * 0.6
    }
  };
}, "getDomainLayouts"), vt = /* @__PURE__ */ i(() => {
  const t = at(), e = _();
  return Z(t, e.themeVariables).cynefin;
}, "getCynefinDomainColors"), X = 3, Lt = { draw: /* @__PURE__ */ i((t, e, n, a) => {
  const c = a.db, p = c.getDomains(), k = c.getTransitions(), P = c.getDiagramTitle(), d = c.getAccTitle(), D = c.getAccDescription(), r = c.getConfig(), m = vt();
  G.debug("Rendering Cynefin diagram");
  const s = r.width, f = r.height, b = r.padding, h = r.showDomainDescriptions, F = r.boundaryAmplitude, R = s + b * 2, W = f + b * 2, E = {
    complex: m.complexBg,
    complicated: m.complicatedBg,
    clear: m.clearBg,
    chaotic: m.chaoticBg,
    confusion: m.confusionBg
  }, B = Ct(e);
  kt(B, W, R, r.useMaxWidth ?? !0), B.attr("viewBox", `0 0 ${R} ${W}`), d && B.append("title").text(d), D && B.append("desc").text(D);
  const A = B.append("g").attr("transform", `translate(${b}, ${b})`), N = zt(s, f), K = it(r.seed, e), ft = A.append("g").attr("class", "cynefin-backgrounds"), J = [
    "complex",
    "complicated",
    "chaotic",
    "clear"
  ];
  for (const l of J) {
    const o = N[l];
    ft.append("rect").attr("class", "cynefinDomain").attr("x", o.x).attr("y", o.y).attr("width", o.w).attr("height", o.h).attr("fill", E[l]).attr("fill-opacity", 0.4).attr("stroke", "none");
  }
  const V = A.append("g").attr("class", "cynefin-boundaries");
  V.append("path").attr("class", "cynefinBoundary").attr("d", st(s, f, K, F)).attr("fill", "none"), V.append("path").attr("class", "cynefinBoundary").attr("d", ct(s, f, K + 100, F)).attr("fill", "none"), V.append("path").attr("class", "cynefinCliff").attr("d", lt(s, f)).attr("fill", "none");
  const pt = s * 0.15, mt = f * 0.15;
  A.append("path").attr("class", "cynefinConfusion").attr("d", dt(s / 2, f / 2, pt, mt)).attr("fill", E.confusion).attr("fill-opacity", 0.5);
  const Q = A.append("g").attr("class", "cynefin-labels");
  for (const l of J) {
    const o = N[l];
    Q.append("text").attr("class", "cynefinDomainLabel").attr("x", o.cx).attr("y", h ? o.cy - 30 : o.cy).attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(l.charAt(0).toUpperCase() + l.slice(1));
  }
  if (Q.append("text").attr("class", "cynefinDomainLabel").attr("x", s / 2).attr("y", h ? f / 2 - 10 : f / 2).attr("text-anchor", "middle").attr("dominant-baseline", "middle").text("Confusion"), h) {
    const l = A.append("g").attr("class", "cynefin-subtitles");
    for (const o of J) {
      const x = N[o], y = nt[o];
      l.append("text").attr("class", "cynefinSubtitle").attr("x", x.cx).attr("y", x.cy - 10).attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(y.model), l.append("text").attr("class", "cynefinSubtitle").attr("x", x.cx).attr("y", x.cy + 5).attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(y.practice);
    }
    l.append("text").attr("class", "cynefinSubtitle").attr("x", s / 2).attr("y", f / 2 + 8).attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(nt.confusion.practice);
  }
  const U = A.append("g").attr("class", "cynefin-items"), j = 26;
  for (const l of [
    "complex",
    "complicated",
    "chaotic",
    "clear",
    "confusion"
  ]) {
    const o = p.get(l);
    if (!o || o.items.length === 0) continue;
    const x = N[l], y = l === "confusion";
    let v = o.items, L = 0;
    y && o.items.length > X && (L = o.items.length - X, v = o.items.slice(0, X));
    let S;
    if (y) {
      const g = h ? 22 : 14;
      S = x.cy + g;
    } else S = x.cy + (h ? 25 : 15);
    if ([...v].forEach((g, T) => {
      const w = S + T * 30, z = U.append("g"), M = z.append("text").attr("class", "cynefinItemText").attr("x", 0).attr("y", j / 2).attr("text-anchor", "middle").attr("dominant-baseline", "central").text(g.label);
      let u = g.label.length * 7;
      const $ = M.node();
      if ($ && typeof $.getBBox == "function") {
        const Y = $.getBBox();
        Y.width > 0 && (u = Y.width);
      }
      const C = u + 20, I = x.cx - C / 2;
      z.attr("transform", `translate(${I}, ${w})`), z.insert("rect", "text").attr("class", "cynefinItem").attr("x", 0).attr("y", 0).attr("width", C).attr("height", j).attr("rx", 4).attr("ry", 4).attr("fill", E[l]).attr("fill-opacity", 0.95), M.attr("x", C / 2).attr("y", j / 2);
    }), L > 0) {
      const g = S + v.length * 30, T = `+${L} more`, w = U.append("g"), z = w.append("text").attr("class", "cynefinItemText").attr("x", 0).attr("y", j / 2).attr("text-anchor", "middle").attr("dominant-baseline", "central").text(T);
      let M = T.length * 7;
      const u = z.node();
      if (u && typeof u.getBBox == "function") {
        const I = u.getBBox();
        I.width > 0 && (M = I.width);
      }
      const $ = M + 20, C = x.cx - $ / 2;
      w.attr("transform", `translate(${C}, ${g})`), w.insert("rect", "text").attr("class", "cynefinItemOverflow").attr("x", 0).attr("y", 0).attr("width", $).attr("height", j).attr("rx", 4).attr("ry", 4).attr("fill", E[l]).attr("fill-opacity", 0.6), z.attr("x", $ / 2).attr("y", j / 2);
    }
  }
  if (k.length > 0) {
    const l = B.select("defs").empty() ? B.append("defs") : B.select("defs"), o = `cynefin-arrow-${e}`;
    l.append("marker").attr("id", o).attr("viewBox", "0 0 10 10").attr("refX", 9).attr("refY", 5).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto-start-reverse").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("class", "cynefinArrowHead");
    const x = A.append("g").attr("class", "cynefin-arrows");
    k.forEach((y) => {
      const v = N[y.from], L = N[y.to];
      if (!v || !L) return;
      if (y.from === y.to) {
        G.warn(`Cynefin renderer: skipping self-loop on domain "${y.from}"`);
        return;
      }
      const S = v.cx, g = v.cy, T = L.cx, w = L.cy, z = (S + T) / 2, M = (g + w) / 2, u = T - S, $ = w - g, C = Math.sqrt(u * u + $ * $), I = C * 0.15, Y = -$ / C, yt = u / C, tt = z + Y * I, et = M + yt * I;
      x.append("path").attr("class", "cynefinArrowLine").attr("d", `M${S},${g} Q${tt},${et} ${T},${w}`).attr("fill", "none").attr("marker-end", `url(#${o})`), y.label && x.append("text").attr("class", "cynefinArrowLabel").attr("x", tt).attr("y", et - 6).attr("text-anchor", "middle").attr("dominant-baseline", "auto").text(y.label);
    });
  }
  P && A.append("text").attr("class", "cynefinTitle").attr("x", s / 2).attr("y", -b / 2).attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(P);
}, "draw") }, Mt = /* @__PURE__ */ i(() => {
  const t = at(), e = _();
  return Z(t, e.themeVariables).cynefin;
}, "getCynefinTheme"), Rt = {
  parser: Tt,
  db: q,
  renderer: Lt,
  styles: /* @__PURE__ */ i(() => {
    const t = Mt();
    return `
	.cynefinDomain {
		stroke: none;
	}
	.cynefinDomainLabel {
		font-size: ${t.domainFontSize}px;
		font-weight: bold;
		fill: ${t.labelColor};
	}
	.cynefinSubtitle {
		font-size: ${t.itemFontSize - 1}px;
		fill: ${t.textColor};
		font-style: italic;
	}
	.cynefinItem {
		fill-opacity: 0.95;
		stroke: ${t.boundaryColor};
		stroke-width: 1;
	}
	.cynefinItemText {
		font-size: ${t.itemFontSize}px;
		fill: ${t.textColor};
	}
	.cynefinItemOverflow {
		fill-opacity: 0.6;
		stroke: ${t.boundaryColor};
		stroke-width: 1;
		stroke-dasharray: 3 2;
	}
	.cynefinBoundary {
		stroke: ${t.boundaryColor};
		stroke-width: ${t.boundaryWidth};
		stroke-dasharray: 6 3;
	}
	.cynefinCliff {
		stroke: ${t.cliffColor};
		stroke-width: ${t.cliffWidth};
	}
	.cynefinConfusion {
		stroke: ${t.boundaryColor};
		stroke-width: 1.5;
		stroke-dasharray: 4 2;
	}
	.cynefinArrowLine {
		stroke: ${t.arrowColor};
		stroke-width: ${t.arrowWidth};
		fill: none;
	}
	.cynefinArrowHead {
		fill: ${t.arrowColor};
		stroke: none;
	}
	.cynefinArrowLabel {
		font-size: ${t.itemFontSize - 1}px;
		fill: ${t.textColor};
	}
	.cynefinTitle {
		font-size: ${t.domainFontSize + 2}px;
		font-weight: bold;
		fill: ${t.labelColor};
	}
	`;
  }, "styles")
};
export {
  Rt as diagram
};
