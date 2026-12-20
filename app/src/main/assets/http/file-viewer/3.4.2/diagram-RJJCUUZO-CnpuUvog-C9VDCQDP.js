import { t as W } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { o as F } from "./chunk-2Q5K7J3B-CpzVY2yd-Y5xXc9KQ.js";
import { S as P, T as Y, b as j, F as G, B as O, k as Z, n as g, I as M, R as E, a8 as q, a as J, E as A, v as U, H as _, bb as K, J as Q, bc as ee } from "./engine-Cqwba5Lg.js";
import { j as te } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var R = /[─━│┃└┗├┣]/, D = /[└┗├┣]/, ie = /[─━]/, V = /^[\s│┃]+$/, C = /^\s*(title[\t ]|accTitle[\t ]*:|accDescr[\t ]*[:{])/, T = /^\s*%%/, oe = "    ";
function N(i) {
  return i.some((t) => R.test(t));
}
g(N, "isBoxDrawingFormat");
function S(i) {
  for (const t of i) {
    const e = D.exec(t);
    if (e?.index && e.index > 0) return e.index;
  }
  return 4;
}
g(S, "inferSegmentWidth");
function H(i, t) {
  return i.replace(/\bline\s+(\d+)\b/gi, (e, o) => {
    const s = parseInt(o, 10), n = t.get(s);
    return n ? `line ${n}` : e;
  });
}
g(H, "remapErrorLines");
function L(i) {
  const t = i.split(`
`), e = /* @__PURE__ */ new Map();
  let o = -1;
  for (const [h, a] of t.entries()) if (a.trim() === "treeView-beta") {
    o = h;
    break;
  }
  if (o === -1) return {
    text: i,
    lineMap: e
  };
  const s = [];
  for (let h = o + 1; h < t.length; h++) {
    const a = t[h];
    a.trim() === "" || T.test(a) || C.test(a) || V.test(a) || s.push(a.replace(/\t/g, "    "));
  }
  if (!N(s)) return {
    text: i,
    lineMap: e
  };
  const n = S(s), r = [];
  let c = 0;
  for (let h = 0; h <= o; h++)
    r.push(t[h]), c++, e.set(c, h + 1);
  for (let h = o + 1; h < t.length; h++) {
    const a = t[h], d = a.trim(), l = h + 1;
    if (d === "") {
      r.push(a), c++, e.set(c, l);
      continue;
    }
    if (T.test(a)) {
      r.push(a), c++, e.set(c, l);
      continue;
    }
    if (C.test(a)) {
      r.push(a), c++, e.set(c, l);
      continue;
    }
    if (V.test(a)) continue;
    const p = a.replace(/\t/g, "    "), m = D.exec(p);
    if (m?.index !== void 0) {
      const u = m.index, w = Math.round(u / n) + 1;
      let f = u + 1;
      for (; f < p.length && ie.test(p[f]); ) f++;
      for (; f < p.length && p[f] === " "; ) f++;
      const y = p.slice(f).trimEnd();
      if (!y) throw new Error(`Line ${l}: Empty node — expected a filename or directory name after the box-drawing prefix`);
      const z = oe.repeat(w);
      r.push(z + y), c++, e.set(c, l);
    } else {
      if (/^[\s─━│┃└┗├┣]+$/.test(p)) continue;
      if (R.test(p))
        r.push(a), c++, e.set(c, l);
      else {
        if (/^\s+/.test(p)) throw new Error(`Line ${l}: Unexpected indentation without box-drawing characters. In box-drawing format, use ├── or └── prefixes for indented nodes.`);
        r.push(a), c++, e.set(c, l);
      }
    }
  }
  return {
    text: r.join(`
`),
    lineMap: e
  };
}
g(L, "preprocessBoxDrawing");
var x = new F(() => ({
  cnt: 1,
  stack: [{
    id: 0,
    level: -1,
    name: "/",
    nodeType: "directory",
    children: []
  }]
})), ne = /* @__PURE__ */ g(() => {
  x.reset(), U();
}, "clear"), re = /* @__PURE__ */ g(() => x.records.stack[0], "getRoot"), se = /* @__PURE__ */ g(() => x.records.cnt, "getCount"), ae = Q.treeView, k = {
  clear: ne,
  addNode: /* @__PURE__ */ g((i, t, e, o, s, n) => {
    for (; i <= x.records.stack[x.records.stack.length - 1].level; ) x.records.stack.pop();
    const r = {
      id: x.records.cnt++,
      level: i,
      name: t,
      nodeType: e,
      icon: s,
      cssClass: o,
      description: n,
      children: []
    };
    x.records.stack[x.records.stack.length - 1].children.push(r), x.records.stack.push(r);
  }, "addNode"),
  getRoot: re,
  getCount: se,
  getConfig: /* @__PURE__ */ g(() => M(ae, A().treeView), "getConfig"),
  getAccTitle: Z,
  getAccDescription: O,
  getDiagramTitle: G,
  setAccDescription: j,
  setAccTitle: Y,
  setDiagramTitle: P
}, ce = /* @__PURE__ */ g((i) => {
  W(i, k);
  for (const t of i.nodes) {
    const e = typeof t.indent == "number" ? t.indent : 0;
    let o = t.name;
    const s = o.endsWith("/");
    s && (o = o.slice(0, -1));
    const n = s ? "directory" : "file", r = t.classAnnotation || void 0, c = t.iconAnnotation, h = c !== void 0 ? c || "none" : void 0, a = t.descAnnotation || void 0, d = a ? _(a, A()) : void 0;
    k.addNode(e, o, n, r, h, d);
  }
}, "populate"), de = { parse: /* @__PURE__ */ g(async (i) => {
  const { text: t, lineMap: e } = L(i);
  try {
    const o = await te("treeView", t);
    E.debug(o), ce(o);
  } catch (o) {
    throw e.size > 0 && o instanceof Error && (o.message = H(o.message, e)), o;
  }
}, "parse") }, b = {
  prefix: "mermaid-treeview",
  height: 24,
  width: 24,
  icons: {
    folder: { body: '<path fill="currentColor" d="M10.59 4.59A2 2 0 0 0 9.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.17z"/>' },
    file: { body: '<path fill="currentColor" fill-rule="evenodd" d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42l-4.82-4.82A2 2 0 0 0 13.17 2H6Zm7.5 1.9l4.6 4.6h-3.6a1 1 0 0 1-1-1V3.9Z" clip-rule="evenodd"/>' }
  }
};
function X(i, t) {
  const e = t?.filenameIcons?.[i];
  if (e) return e;
  const o = i.lastIndexOf(".");
  if (o > 0) {
    const s = i.substring(o).toLowerCase(), n = t?.extensionIcons;
    return n?.[s] ?? n?.[s.slice(1)];
  }
}
g(X, "detectIcon");
function $(i, t) {
  return i.includes(":") ? i : i in b.icons || !t ? `${b.prefix}:${i}` : `${t}:${i}`;
}
g($, "qualifyIcon");
function B(i, t) {
  if (i.icon !== "none") {
    if (i.icon) return $(i.icon, t.defaultIconPack);
    if (t.showIcons) {
      if (i.nodeType === "file") {
        const e = X(i.name, t);
        if (e === "none") return;
        if (e) return $(e, t.defaultIconPack);
      }
      return `${b.prefix}:${i.nodeType === "directory" ? "folder" : "file"}`;
    }
  }
}
g(B, "getNodeIcon");
ee([{
  name: b.prefix,
  icons: b
}]);
var v = 14, le = 4, he = 16, pe = /* @__PURE__ */ g(async (i, t) => {
  const e = [], o = /* @__PURE__ */ g((n) => {
    const r = B(n, t);
    r && e.push({
      icon: r,
      node: n
    }), n.children.forEach(o);
  }, "collect");
  o(i);
  const s = await Promise.all(e.map(async ({ icon: n, node: r }) => ({
    id: r.id,
    svg: await K(n, {
      height: v,
      width: v
    })
  })));
  return new Map(s.map(({ id: n, svg: r }) => [n, r]));
}, "resolveNodeIcons"), ge = /* @__PURE__ */ g((i, t, e, o, s, n) => {
  const r = o.append("g");
  let c = "treeView-node-label";
  e.nodeType === "directory" && (c += " treeView-node-dir"), e.cssClass && (c += ` ${e.cssClass}`);
  const h = v + le, a = B(e, s), d = a !== void 0;
  a && r.append("g").attr("class", "treeView-node-icon").attr("transform", `translate(${i + s.paddingX}, ${t + s.paddingY})`).html(n.get(e.id) ?? "");
  const l = r.append("text").text(e.name).attr("dominant-baseline", "middle").attr("class", c), { height: p, width: m } = l.node().getBBox(), u = p + s.paddingY * 2, w = i + s.paddingX + (d ? h : 0);
  l.attr("x", w), l.attr("y", t + u / 2);
  const f = w + m;
  return e.BBox = {
    x: i,
    y: t,
    width: m + s.paddingX * 2 + (d ? h : 0),
    height: u
  }, e.cssClass?.split(/\s+/).includes("highlight") && r.insert("rect", ":first-child").attr("x", i).attr("y", t + 1).attr("width", 0).attr("height", u - 2).attr("rx", 3).attr("class", "treeView-highlight-bg"), {
    node: e,
    nodeGroup: r,
    labelRightEdge: f,
    centerY: t + u / 2
  };
}, "positionLabel"), I = /* @__PURE__ */ g((i, t, e, o, s, n) => i.append("line").attr("x1", t).attr("y1", e).attr("x2", o).attr("y2", s).attr("stroke-width", n).attr("class", "treeView-node-line"), "positionLine"), fe = /* @__PURE__ */ g((i, t, e, o) => {
  let s = 0, n = 0;
  const r = [], c = /* @__PURE__ */ g((d, l, p, m) => {
    const u = m * (p.rowIndent + p.paddingX), w = ge(u, s, l, d, p, o);
    r.push(w);
    const { height: f, width: y } = l.BBox;
    I(d, u - p.rowIndent, s + f / 2, u, s + f / 2, p.lineThickness), n = Math.max(n, u + y), s += f;
  }, "drawNode"), h = /* @__PURE__ */ g((d, l = 0) => {
    c(i, d, e, l), d.children.forEach((w) => {
      h(w, l + 1);
    });
    const { x: p, y: m, height: u } = d.BBox;
    if (d.children.length) {
      const { y: w, height: f } = d.children[d.children.length - 1].BBox;
      I(i, p + e.paddingX, m + u, p + e.paddingX, w + f / 2 + e.lineThickness / 2, e.lineThickness);
    }
  }, "processNode");
  h(t);
  const a = r.filter((d) => d.node.description);
  if (a.length > 0) {
    const d = Math.max(...r.map((l) => l.labelRightEdge)) + he;
    for (const l of a) {
      const p = l.nodeGroup.append("text").text(l.node.description).attr("dominant-baseline", "middle").attr("class", "treeView-node-description").attr("x", d).attr("y", l.centerY).node().getBBox();
      n = Math.max(n, d + p.width + e.paddingX);
    }
  }
  for (const d of r) if (d.node.cssClass?.split(/\s+/).includes("highlight")) {
    const l = d.nodeGroup.select(".treeView-highlight-bg");
    if (!l.empty()) {
      const p = n - d.node.BBox.x + 8;
      l.attr("width", p), n = Math.max(n, d.node.BBox.x + p + 2);
    }
  }
  return {
    totalHeight: s,
    totalWidth: n
  };
}, "drawTree"), ue = { draw: /* @__PURE__ */ g(async (i, t, e, o) => {
  E.debug(`Rendering treeView diagram
` + i);
  const s = o.db, n = s.getRoot(), r = s.getConfig(), c = q(t), h = c.append("g");
  h.attr("class", "tree-view");
  const { totalHeight: a, totalWidth: d } = fe(h, n, r, await pe(n, r));
  c.attr("viewBox", `-${r.lineThickness / 2} 0 ${d} ${a}`), J(c, a, d, r.useMaxWidth);
}, "draw") }, we = {
  labelFontSize: "16px",
  labelColor: "black",
  lineColor: "black",
  iconColor: "#546e7a",
  descriptionColor: "#6a9955",
  highlightBg: "rgba(255, 193, 7, 0.15)",
  highlightStroke: "#ffc107"
}, ke = {
  db: k,
  renderer: ue,
  parser: de,
  styles: /* @__PURE__ */ g(({ treeView: i }) => {
    const { labelFontSize: t, labelColor: e, lineColor: o, iconColor: s, descriptionColor: n, highlightBg: r, highlightStroke: c } = M(we, i);
    return `
    .treeView-node-label {
        font-size: ${t};
        fill: ${e};
        white-space: pre;
    }
    .treeView-node-dir {
        font-weight: bold;
    }
    .treeView-node-line {
        stroke: ${o};
    }
    .treeView-node-icon {
        color: ${s};
    }
    .treeView-node-description {
        font-size: ${t};
        fill: ${n};
        font-style: italic;
        white-space: pre;
    }
    .treeView-highlight-bg {
        fill: ${r};
        stroke: ${c};
        stroke-width: 1;
    }
    `;
  }, "styles")
};
export {
  ke as diagram
};
