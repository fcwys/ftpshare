import { l as he } from "./chunk-CNRTWJTD-q1yVEUJc-DKM2rqC-.js";
import { t as pe } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { n as $, ap as ue, E as Q, I as Z, a8 as fe, a as me, R as K, bi as W, g as q, T as ge, k as ye, S as xe, F as Se, B as ve, b as be, J as $e, bj as Ce, v as we } from "./engine-Cqwba5Lg.js";
import { h as Y } from "./ordinal-eSEgEyfm-C1v7dl7W.js";
import { n as V } from "./d3-format-CeQs0xo9-D_YpGW6B.js";
import { j as Me } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
function ke(t) {
  var a = 0, n = t.children, r = n && n.length;
  if (!r) a = 1;
  else for (; --r >= 0; ) a += n[r].value;
  t.value = a;
}
function Le() {
  return this.eachAfter(ke);
}
function Te(t, a) {
  let n = -1;
  for (const r of this) t.call(a, r, ++n, this);
  return this;
}
function ze(t, a) {
  for (var n = this, r = [n], l, s, c = -1; n = r.pop(); )
    if (t.call(a, n, ++c, this), l = n.children) for (s = l.length - 1; s >= 0; --s) r.push(l[s]);
  return this;
}
function Pe(t, a) {
  for (var n = this, r = [n], l = [], s, c, h, f = -1; n = r.pop(); )
    if (l.push(n), s = n.children) for (c = 0, h = s.length; c < h; ++c) r.push(s[c]);
  for (; n = l.pop(); ) t.call(a, n, ++f, this);
  return this;
}
function Fe(t, a) {
  let n = -1;
  for (const r of this) if (t.call(a, r, ++n, this)) return r;
}
function Ae(t) {
  return this.eachAfter(function(a) {
    for (var n = +t(a.data) || 0, r = a.children, l = r && r.length; --l >= 0; ) n += r[l].value;
    a.value = n;
  });
}
function Be(t) {
  return this.eachBefore(function(a) {
    a.children && a.children.sort(t);
  });
}
function Ne(t) {
  for (var a = this, n = We(a, t), r = [a]; a !== n; )
    a = a.parent, r.push(a);
  for (var l = r.length; t !== n; )
    r.splice(l, 0, t), t = t.parent;
  return r;
}
function We(t, a) {
  if (t === a) return t;
  var n = t.ancestors(), r = a.ancestors(), l = null;
  for (t = n.pop(), a = r.pop(); t === a; )
    l = t, t = n.pop(), a = r.pop();
  return l;
}
function Re() {
  for (var t = this, a = [t]; t = t.parent; ) a.push(t);
  return a;
}
function De() {
  return Array.from(this);
}
function Ie() {
  var t = [];
  return this.eachBefore(function(a) {
    a.children || t.push(a);
  }), t;
}
function Ee() {
  var t = this, a = [];
  return t.each(function(n) {
    n !== t && a.push({
      source: n.parent,
      target: n
    });
  }), a;
}
function* Ve() {
  var t = this, a, n = [t], r, l, s;
  do
    for (a = n.reverse(), n = []; t = a.pop(); )
      if (yield t, r = t.children) for (l = 0, s = r.length; l < s; ++l) n.push(r[l]);
  while (n.length);
}
function ee(t, a) {
  t instanceof Map ? (t = [void 0, t], a === void 0 && (a = Oe)) : a === void 0 && (a = He);
  for (var n = new J(t), r, l = [n], s, c, h, f; r = l.pop(); ) if ((c = a(r.data)) && (f = (c = Array.from(c)).length))
    for (r.children = c, h = f - 1; h >= 0; --h)
      l.push(s = c[h] = new J(c[h])), s.parent = r, s.depth = r.depth + 1;
  return n.eachBefore(_e);
}
function je() {
  return ee(this).eachBefore(Ge);
}
function He(t) {
  return t.children;
}
function Oe(t) {
  return Array.isArray(t) ? t[1] : null;
}
function Ge(t) {
  t.data.value !== void 0 && (t.value = t.data.value), t.data = t.data.data;
}
function _e(t) {
  var a = 0;
  do
    t.height = a;
  while ((t = t.parent) && t.height < ++a);
}
function J(t) {
  this.data = t, this.depth = this.height = 0, this.parent = null;
}
J.prototype = ee.prototype = {
  constructor: J,
  count: Le,
  each: Te,
  eachAfter: Pe,
  eachBefore: ze,
  find: Fe,
  sum: Ae,
  sort: Be,
  path: Ne,
  ancestors: Re,
  descendants: De,
  leaves: Ie,
  links: Ee,
  copy: je,
  [Symbol.iterator]: Ve
};
function qe(t) {
  if (typeof t != "function") throw new Error();
  return t;
}
function j() {
  return 0;
}
function H(t) {
  return function() {
    return t;
  };
}
function Je(t) {
  t.x0 = Math.round(t.x0), t.y0 = Math.round(t.y0), t.x1 = Math.round(t.x1), t.y1 = Math.round(t.y1);
}
function Ue(t, a, n, r, l) {
  for (var s = t.children, c, h = -1, f = s.length, i = t.value && (r - a) / t.value; ++h < f; )
    c = s[h], c.y0 = n, c.y1 = l, c.x0 = a, c.x1 = a += c.value * i;
}
function Xe(t, a, n, r, l) {
  for (var s = t.children, c, h = -1, f = s.length, i = t.value && (l - n) / t.value; ++h < f; )
    c = s[h], c.x0 = a, c.x1 = r, c.y0 = n, c.y1 = n += c.value * i;
}
var Ye = (1 + Math.sqrt(5)) / 2;
function Ze(t, a, n, r, l, s) {
  for (var c = [], h = a.children, f, i, p = 0, v = 0, o = h.length, S, y, x = a.value, u, m, F, T, A, D, L; p < o; ) {
    S = l - n, y = s - r;
    do
      u = h[v++].value;
    while (!u && v < o);
    for (m = F = u, D = Math.max(y / S, S / y) / (x * t), L = u * u * D, A = Math.max(F / L, L / m); v < o; ++v) {
      if (u += i = h[v].value, i < m && (m = i), i > F && (F = i), L = u * u * D, T = Math.max(F / L, L / m), T > A) {
        u -= i;
        break;
      }
      A = T;
    }
    c.push(f = {
      value: u,
      dice: S < y,
      children: h.slice(p, v)
    }), f.dice ? Ue(f, n, r, l, x ? r += y * u / x : s) : Xe(f, n, r, x ? n += S * u / x : l, s), x -= u, p = v;
  }
  return c;
}
var Ke = (function t(a) {
  function n(r, l, s, c, h) {
    Ze(a, r, l, s, c, h);
  }
  return n.ratio = function(r) {
    return t((r = +r) > 1 ? r : 1);
  }, n;
})(Ye);
function Qe() {
  var t = Ke, a = !1, n = 1, r = 1, l = [0], s = j, c = j, h = j, f = j, i = j;
  function p(o) {
    return o.x0 = o.y0 = 0, o.x1 = n, o.y1 = r, o.eachBefore(v), l = [0], a && o.eachBefore(Je), o;
  }
  function v(o) {
    var S = l[o.depth], y = o.x0 + S, x = o.y0 + S, u = o.x1 - S, m = o.y1 - S;
    u < y && (y = u = (y + u) / 2), m < x && (x = m = (x + m) / 2), o.x0 = y, o.y0 = x, o.x1 = u, o.y1 = m, o.children && (S = l[o.depth + 1] = s(o) / 2, y += i(o) - S, x += c(o) - S, u -= h(o) - S, m -= f(o) - S, u < y && (y = u = (y + u) / 2), m < x && (x = m = (x + m) / 2), t(o, y, x, u, m));
  }
  return p.round = function(o) {
    return arguments.length ? (a = !!o, p) : a;
  }, p.size = function(o) {
    return arguments.length ? (n = +o[0], r = +o[1], p) : [n, r];
  }, p.tile = function(o) {
    return arguments.length ? (t = qe(o), p) : t;
  }, p.padding = function(o) {
    return arguments.length ? p.paddingInner(o).paddingOuter(o) : p.paddingInner();
  }, p.paddingInner = function(o) {
    return arguments.length ? (s = typeof o == "function" ? o : H(+o), p) : s;
  }, p.paddingOuter = function(o) {
    return arguments.length ? p.paddingTop(o).paddingRight(o).paddingBottom(o).paddingLeft(o) : p.paddingTop();
  }, p.paddingTop = function(o) {
    return arguments.length ? (c = typeof o == "function" ? o : H(+o), p) : c;
  }, p.paddingRight = function(o) {
    return arguments.length ? (h = typeof o == "function" ? o : H(+o), p) : h;
  }, p.paddingBottom = function(o) {
    return arguments.length ? (f = typeof o == "function" ? o : H(+o), p) : f;
  }, p.paddingLeft = function(o) {
    return arguments.length ? (i = typeof o == "function" ? o : H(+o), p) : i;
  }, p;
}
var re = class {
  constructor() {
    this.nodes = [], this.levels = /* @__PURE__ */ new Map(), this.outerNodes = [], this.classes = /* @__PURE__ */ new Map(), this.setAccTitle = ge, this.getAccTitle = ye, this.setDiagramTitle = xe, this.getDiagramTitle = Se, this.getAccDescription = ve, this.setAccDescription = be;
  }
  getNodes() {
    return this.nodes;
  }
  getConfig() {
    const t = $e, a = Q();
    return Z({
      ...t.treemap,
      ...a.treemap ?? {}
    });
  }
  addNode(t, a) {
    this.nodes.push(t), this.levels.set(t, a), a === 0 && (this.outerNodes.push(t), this.root ?? (this.root = t));
  }
  getRoot() {
    return {
      name: "",
      children: this.outerNodes
    };
  }
  addClass(t, a) {
    const n = this.classes.get(t) ?? {
      id: t,
      styles: [],
      textStyles: []
    }, r = a.replace(/\\,/g, "§§§").replace(/,/g, ";").replace(/§§§/g, ",").split(";");
    r && r.forEach((l) => {
      Ce(l) && (n?.textStyles ? n.textStyles.push(l) : n.textStyles = [l]), n?.styles ? n.styles.push(l) : n.styles = [l];
    }), this.classes.set(t, n);
  }
  getClasses() {
    return this.classes;
  }
  getStylesForClass(t) {
    return this.classes.get(t)?.styles ?? [];
  }
  clear() {
    we(), this.nodes = [], this.levels = /* @__PURE__ */ new Map(), this.outerNodes = [], this.classes = /* @__PURE__ */ new Map(), this.root = void 0;
  }
}, le = ($(re, "TreeMapDB"), re);
function oe(t) {
  if (!t.length) return [];
  const a = [], n = [];
  return t.forEach((r) => {
    const l = {
      name: r.name,
      children: r.type === "Leaf" ? void 0 : []
    };
    for (l.classSelector = r?.classSelector, r?.cssCompiledStyles && (l.cssCompiledStyles = r.cssCompiledStyles), r.type === "Leaf" && r.value !== void 0 && (l.value = r.value); n.length > 0 && n[n.length - 1].level >= r.level; ) n.pop();
    if (n.length === 0) a.push(l);
    else {
      const s = n[n.length - 1].node;
      s.children ? s.children.push(l) : s.children = [l];
    }
    r.type !== "Leaf" && n.push({
      node: l,
      level: r.level
    });
  }), a;
}
$(oe, "buildHierarchy");
var et = /* @__PURE__ */ $((t, a) => {
  pe(t, a);
  const n = [];
  for (const s of t.TreemapRows ?? []) s.$type === "ClassDefStatement" && a.addClass(s.className ?? "", s.styleText ?? "");
  for (const s of t.TreemapRows ?? []) {
    const c = s.item;
    if (!c) continue;
    const h = s.indent ? parseInt(s.indent) : 0, f = tt(c), i = c.classSelector ? a.getStylesForClass(c.classSelector) : [], p = i.length > 0 ? i : void 0, v = {
      level: h,
      name: f,
      type: c.$type,
      value: c.value,
      classSelector: c.classSelector,
      cssCompiledStyles: p
    };
    n.push(v);
  }
  const r = oe(n), l = /* @__PURE__ */ $((s, c) => {
    for (const h of s)
      a.addNode(h, c), h.children && h.children.length > 0 && l(h.children, c + 1);
  }, "addNodesRecursively");
  l(r, 0);
}, "populate"), tt = /* @__PURE__ */ $((t) => t.name ? String(t.name) : "", "getItemName"), se = {
  parser: { yy: void 0 },
  parse: /* @__PURE__ */ $(async (t) => {
    try {
      const a = await Me("treemap", t);
      K.debug("Treemap AST:", a);
      const n = se.parser?.yy;
      if (!(n instanceof le)) throw new Error("parser.parser?.yy was not a TreemapDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");
      et(a, n);
    } catch (a) {
      throw K.error("Error parsing treemap:", a), a;
    }
  }, "parse")
}, at = 10, R = 10, O = 25, nt = {
  draw: /* @__PURE__ */ $((t, a, n, r) => {
    const l = r.db, s = l.getConfig(), c = s.padding ?? at, h = l.getDiagramTitle(), f = l.getRoot(), { themeVariables: i } = Q();
    if (!f) return;
    const p = h ? 30 : 0, v = fe(a), o = s.nodeWidth ? s.nodeWidth * R : 960, S = s.nodeHeight ? s.nodeHeight * R : 500, y = o, x = S + p;
    v.attr("viewBox", `0 0 ${y} ${x}`), me(v, x, y, s.useMaxWidth);
    let u;
    try {
      const e = s.valueFormat || ",";
      if (e === "$0,0") u = /* @__PURE__ */ $((d) => "$" + V(",")(d), "valueFormat");
      else if (e.startsWith("$") && e.includes(",")) {
        const d = /\.\d+/.exec(e), b = d ? d[0] : "";
        u = /* @__PURE__ */ $((M) => "$" + V("," + b)(M), "valueFormat");
      } else if (e.startsWith("$")) {
        const d = e.substring(1);
        u = /* @__PURE__ */ $((b) => "$" + V(d || "")(b), "valueFormat");
      } else u = V(e);
    } catch (e) {
      K.error("Error creating format function:", e), u = V(",");
    }
    const m = Y().range([
      "transparent",
      i.cScale0,
      i.cScale1,
      i.cScale2,
      i.cScale3,
      i.cScale4,
      i.cScale5,
      i.cScale6,
      i.cScale7,
      i.cScale8,
      i.cScale9,
      i.cScale10,
      i.cScale11
    ]), F = Y().range([
      "transparent",
      i.cScalePeer0,
      i.cScalePeer1,
      i.cScalePeer2,
      i.cScalePeer3,
      i.cScalePeer4,
      i.cScalePeer5,
      i.cScalePeer6,
      i.cScalePeer7,
      i.cScalePeer8,
      i.cScalePeer9,
      i.cScalePeer10,
      i.cScalePeer11
    ]), T = Y().range([
      i.cScaleLabel0,
      i.cScaleLabel1,
      i.cScaleLabel2,
      i.cScaleLabel3,
      i.cScaleLabel4,
      i.cScaleLabel5,
      i.cScaleLabel6,
      i.cScaleLabel7,
      i.cScaleLabel8,
      i.cScaleLabel9,
      i.cScaleLabel10,
      i.cScaleLabel11
    ]);
    h && v.append("text").attr("x", y / 2).attr("y", p / 2).attr("class", "treemapTitle").attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(h);
    const A = v.append("g").attr("transform", `translate(0, ${p})`).attr("class", "treemapContainer"), D = ee(f).sum((e) => e.value ?? 0).sort((e, d) => (d.value ?? 0) - (e.value ?? 0)), L = Qe().size([o, S]).paddingTop((e) => e.children && e.children.length > 0 ? O + R : 0).paddingInner(c).paddingLeft((e) => e.children && e.children.length > 0 ? R : 0).paddingRight((e) => e.children && e.children.length > 0 ? R : 0).paddingBottom((e) => e.children && e.children.length > 0 ? R : 0).round(!0)(D), ie = L.descendants().filter((e) => e.children && e.children.length > 0), I = A.selectAll(".treemapSection").data(ie).enter().append("g").attr("class", "treemapSection").attr("transform", (e) => `translate(${e.x0},${e.y0})`);
    I.append("rect").attr("width", (e) => e.x1 - e.x0).attr("height", O).attr("class", "treemapSectionHeader").attr("fill", "none").attr("fill-opacity", 0.6).attr("stroke-width", 0.6).attr("style", (e) => e.depth === 0 ? "display: none;" : ""), I.append("clipPath").attr("id", (e, d) => `clip-section-${a}-${d}`).append("rect").attr("width", (e) => Math.max(0, e.x1 - e.x0 - 12)).attr("height", O), I.append("rect").attr("width", (e) => e.x1 - e.x0).attr("height", (e) => e.y1 - e.y0).attr("class", (e, d) => `treemapSection section${d}`).attr("fill", (e) => m(e.data.name)).attr("fill-opacity", 0.6).attr("stroke", (e) => F(e.data.name)).attr("stroke-width", 2).attr("stroke-opacity", 0.4).attr("style", (e) => {
      if (e.depth === 0) return "display: none;";
      const d = W({ cssCompiledStyles: e.data.cssCompiledStyles });
      return d.nodeStyles + ";" + d.borderStyles.join(";");
    }), I.append("text").attr("class", "treemapSectionLabel").attr("x", 6).attr("y", O / 2).attr("dominant-baseline", "middle").text((e) => e.depth === 0 ? "" : e.data.name).attr("font-weight", "bold").attr("clip-path", (e, d) => `url(#clip-section-${a}-${d})`).attr("style", (e) => e.depth === 0 ? "display: none;" : "dominant-baseline: middle; font-size: 12px; fill:" + T(e.data.name) + "; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" + W({ cssCompiledStyles: e.data.cssCompiledStyles }).labelStyles.replace("color:", "fill:")).each(function(e) {
      if (e.depth === 0) return;
      const d = q(this), b = e.data.name;
      d.text(b);
      const M = e.x1 - e.x0, P = 6;
      let C;
      s.showValues !== !1 && e.value ? C = M - 10 - 30 - 10 - P : C = M - P - 6;
      const w = Math.max(15, C), g = d.node();
      if (g.getComputedTextLength() > w) {
        let k = b;
        for (; k.length > 0; ) {
          if (k = b.substring(0, k.length - 1), k.length === 0) {
            d.text("..."), g.getComputedTextLength() > w && d.text("");
            break;
          }
          if (d.text(k + "..."), g.getComputedTextLength() <= w) break;
        }
      }
    }), s.showValues !== !1 && I.append("text").attr("class", "treemapSectionValue").attr("x", (e) => e.x1 - e.x0 - 10).attr("y", O / 2).attr("text-anchor", "end").attr("dominant-baseline", "middle").text((e) => e.value ? u(e.value) : "").attr("font-style", "italic").attr("style", (e) => e.depth === 0 ? "display: none;" : "text-anchor: end; dominant-baseline: middle; font-size: 10px; fill:" + T(e.data.name) + "; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" + W({ cssCompiledStyles: e.data.cssCompiledStyles }).labelStyles.replace("color:", "fill:"));
    const te = L.leaves(), z = te.length > 20, ce = z ? 16 : 38, G = z ? 14 : 28, B = z ? 4 : 8, E = z ? 4 : 6, U = z ? 2 : 4, ae = z ? 8 : 10, X = z ? 1 : 2, _ = A.selectAll(".treemapLeafGroup").data(te).enter().append("g").attr("class", (e, d) => `treemapNode treemapLeafGroup leaf${d}${e.data.classSelector ? ` ${e.data.classSelector}` : ""}x`).attr("transform", (e) => `translate(${e.x0},${e.y0})`);
    _.append("rect").attr("width", (e) => e.x1 - e.x0).attr("height", (e) => e.y1 - e.y0).attr("class", "treemapLeaf").attr("fill", (e) => e.parent ? m(e.parent.data.name) : m(e.data.name)).attr("style", (e) => W({ cssCompiledStyles: e.data.cssCompiledStyles }).nodeStyles).attr("fill-opacity", 0.3).attr("stroke", (e) => e.parent ? m(e.parent.data.name) : m(e.data.name)).attr("stroke-width", 3), _.append("clipPath").attr("id", (e, d) => `clip-${a}-${d}`).append("rect").attr("width", (e) => Math.max(0, e.x1 - e.x0 - 4)).attr("height", (e) => Math.max(0, e.y1 - e.y0 - 4)), _.append("text").attr("class", "treemapLabel").attr("x", (e) => (e.x1 - e.x0) / 2).attr("y", (e) => (e.y1 - e.y0) / 2).attr("style", (e) => `text-anchor: middle; dominant-baseline: middle; font-size: ${ce}px;fill:` + T(e.data.name) + ";" + W({ cssCompiledStyles: e.data.cssCompiledStyles }).labelStyles.replace("color:", "fill:")).attr("clip-path", (e, d) => `url(#clip-${a}-${d})`).text((e) => e.data.name).each(function(e) {
      const d = q(this), b = e.x1 - e.x0, M = e.y1 - e.y0, P = d.node(), C = b - 2 * U, w = M - 2 * U;
      if (C < ae || w < ae) {
        d.style("display", "none");
        return;
      }
      let g = parseInt(d.style("font-size"), 10);
      const k = 0.6;
      for (; P.getComputedTextLength() > C && g > B; )
        g--, d.style("font-size", `${g}px`);
      let N = Math.max(E, Math.min(G, Math.round(g * k))), ne = g + X + N;
      for (; ne > w && g > B && (g--, N = Math.max(E, Math.min(G, Math.round(g * k))), !(N < E && g === B)); )
        d.style("font-size", `${g}px`), ne = g + X + N;
      d.style("font-size", `${g}px`), z ? (g < B || w < B) && d.style("display", "none") : (P.getComputedTextLength() > C || g < B || w < g) && d.style("display", "none");
    }), s.showValues !== !1 && _.append("text").attr("class", "treemapValue").attr("x", (e) => (e.x1 - e.x0) / 2).attr("y", function(e) {
      return (e.y1 - e.y0) / 2;
    }).attr("style", (e) => `text-anchor: middle; dominant-baseline: hanging; font-size: ${G}px;fill:` + T(e.data.name) + ";" + W({ cssCompiledStyles: e.data.cssCompiledStyles }).labelStyles.replace("color:", "fill:")).attr("clip-path", (e, d) => `url(#clip-${a}-${d})`).text((e) => e.value ? u(e.value) : "").each(function(e) {
      const d = q(this), b = this.parentNode;
      if (!b) {
        d.style("display", "none");
        return;
      }
      const M = q(b).select(".treemapLabel");
      if (M.empty() || M.style("display") === "none") {
        d.style("display", "none");
        return;
      }
      const P = parseFloat(M.style("font-size")), C = Math.max(E, Math.min(G, Math.round(P * 0.6)));
      d.style("font-size", `${C}px`);
      const w = (e.y1 - e.y0) / 2 + P / 2 + X;
      d.attr("y", w);
      const g = e.x1 - e.x0, k = e.y1 - e.y0 - 4, N = g - 2 * U;
      d.node().getComputedTextLength() > N || w + C > k || C < E ? d.style("display", "none") : d.style("display", null);
    });
    const de = s.diagramPadding ?? 8;
    he(v, de, "flowchart", s?.useMaxWidth || !1);
  }, "draw"),
  getClasses: /* @__PURE__ */ $(function(t, a) {
    return a.db.getClasses();
  }, "getClasses")
}, rt = {
  sectionStrokeColor: "black",
  sectionStrokeWidth: "1",
  sectionFillColor: "#efefef",
  leafStrokeColor: "black",
  leafStrokeWidth: "1",
  leafFillColor: "#efefef",
  labelFontSize: "12px",
  valueFontSize: "10px",
  titleFontSize: "14px"
}, ht = {
  parser: se,
  get db() {
    return new le();
  },
  renderer: nt,
  styles: /* @__PURE__ */ $(({ treemap: t } = {}) => {
    const a = ue(), n = Q(), r = Z(a, n.themeVariables), l = Z(rt, t), s = l.titleColor ?? r.titleColor, c = l.labelColor ?? r.textColor, h = l.valueColor ?? r.textColor;
    return `
  .treemapNode.section {
    stroke: ${l.sectionStrokeColor};
    stroke-width: ${l.sectionStrokeWidth};
    fill: ${l.sectionFillColor};
  }
  .treemapNode.leaf {
    stroke: ${l.leafStrokeColor};
    stroke-width: ${l.leafStrokeWidth};
    fill: ${l.leafFillColor};
  }
  .treemapLabel {
    fill: ${c};
    font-size: ${l.labelFontSize};
  }
  .treemapValue {
    fill: ${h};
    font-size: ${l.valueFontSize};
  }
  .treemapTitle {
    fill: ${s};
    font-size: ${l.titleFontSize};
  }
  `;
  }, "getStyles")
};
export {
  ht as diagram
};
