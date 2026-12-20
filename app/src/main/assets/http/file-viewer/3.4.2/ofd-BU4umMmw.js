import { J as xt } from "./index-DzjIbObQ.js";
const U = (t) => {
  let e = t.split(" "), o = [], n = 0;
  for (; n < e.length; ) {
    if (e[n] === "M" || e[n] === "S") {
      let i = {
        type: "M",
        x: parseFloat(e[n + 1]),
        y: parseFloat(e[n + 2])
      };
      n = n + 3, o.push(i);
    }
    if (e[n] === "L") {
      let i = {
        type: "L",
        x: parseFloat(e[n + 1]),
        y: parseFloat(e[n + 2])
      };
      n = n + 3, o.push(i);
    } else if (e[n] === "C") {
      let i = {
        type: "C",
        x: 0,
        y: 0
      };
      o.push(i), n++;
    } else if (e[n] === "B") {
      let i = {
        type: "B",
        x1: parseFloat(e[n + 1]),
        y1: parseFloat(e[n + 2]),
        x2: parseFloat(e[n + 3]),
        y2: parseFloat(e[n + 4]),
        x3: parseFloat(e[n + 5]),
        y3: parseFloat(e[n + 6])
      };
      n = n + 7, o.push(i);
    } else if (e[n] === "Q") {
      let i = {
        type: "Q",
        x1: parseFloat(e[n + 1]),
        y1: parseFloat(e[n + 2]),
        x2: parseFloat(e[n + 3]),
        y2: parseFloat(e[n + 4])
      };
      n = n + 5, o.push(i);
    } else
      n++;
  }
  return o;
}, q = function(t) {
  let e = [];
  for (let o = 0; o < t.length; o++) {
    let n = t[o];
    if (n.type === "M" || n.type === "L" || n.type === "C") {
      let i = 0, s = 0;
      i = n.x, s = n.y, n.x = g(i), n.y = g(s), e.push(n);
    } else if (n.type === "B") {
      let i = n.x1, s = n.y1, r = n.x2, a = n.y2, l = n.x3, f = n.y3, c = {
        type: "B",
        x1: g(i),
        y1: g(s),
        x2: g(r),
        y2: g(a),
        x3: g(l),
        y3: g(f)
      };
      e.push(c);
    } else if (n.type === "Q") {
      let i = {
        type: "Q",
        x1: g(n.x1),
        y1: g(n.y1),
        x2: g(n.x2),
        y2: g(n.y2)
      };
      e.push(i);
    }
  }
  return e;
}, wt = function(t, e) {
  return t * e / 25.4;
};
let R = 10, v = R;
const bt = function(t) {
  R = t > 5 ? 5 : t;
}, z = function(t) {
  v = t > 1 ? t : 1, v = v > R ? R : v;
}, $t = function() {
  return v;
}, g = function(t) {
  return wt(t, v * 25.4);
}, At = function(t, e = 1e5) {
  const o = String(t ?? "").trim().split(/\s+/), n = [], i = Math.max(0, Math.min(1e5, e));
  for (let s = 0; s < o.length && n.length < i; s++) {
    let r = 1;
    if (o[s] === "g" && (r = Number(o[++s]), s++, !Number.isSafeInteger(r) || r < 0))
      break;
    const a = Number(o[s]);
    if (!o[s] || !Number.isFinite(a)) break;
    r = Math.min(r, i - n.length);
    for (let l = 0; l < r; l++) n.push(a);
  }
  return n;
}, Ct = function(t) {
  const e = [];
  for (const o of t || []) {
    if (o == null) continue;
    const n = typeof o == "string" ? o : o["#text"];
    if (n == null || n === "") continue;
    const i = Bt(String(n)), s = Array.from(i).length, r = (c) => Number.isFinite(Number.parseFloat(c)) ? Number.parseFloat(c) : 0, a = r(o["@_X"]), l = r(o["@_Y"]), f = (c, u) => {
      const d = [g(c)];
      for (const p of At(u, s - 1))
        c += p, d.push(g(c));
      return d;
    };
    e.push({
      x: g(a),
      y: g(l),
      text: i,
      xPositions: f(a, o["@_DeltaX"]),
      yPositions: f(l, o["@_DeltaY"])
    });
  }
  return e;
}, T = function(t) {
  return t && t.indexOf("/") === 0 && (t = t.replace("/", "")), t;
}, St = function(t) {
  return !t && typeof t != "string" ? "" : t.substring(t.lastIndexOf(".") + 1);
};
let Pt = /&\w+;|&#(x?[0-9a-fA-F]+);/g, _t = {
  "&lt;": "<",
  "&gt;": ">",
  "&amp;": "&",
  "&nbsp;": " ",
  "&quot;": '"',
  "&copy;": "",
  "&apos;": "'"
  // Add more
};
const Ft = function(t) {
  return t = t ?? this.toString(), typeof t != "string" ? t : t.replace(
    Pt,
    function(e, o) {
      var n = _t[e];
      if (n == null)
        if (o) {
          const i = /^x/i.test(o) ? parseInt(o.slice(1), 16) : parseInt(o, 10);
          n = Number.isFinite(i) ? String.fromCodePoint(i == 160 ? 32 : i) : e;
        } else
          n = e;
      return n;
    }
  );
}, Bt = function(t) {
  return t = Ft(t), typeof t != "string" ? t : t.replace(/\\0x([0-9a-fA-F]{4,6})/g, function(e, o) {
    const n = parseInt(o, 16);
    return Number.isFinite(n) ? String.fromCodePoint(n == 160 ? 32 : n) : e;
  });
};
let N = {
  楷体: "楷体, KaiTi, Kai, simkai",
  kaiti: "楷体, KaiTi, Kai, simkai",
  Kai: "楷体, KaiTi, Kai",
  simsun: "SimSun, simsun, Songti SC",
  宋体: "SimSun, simsun, Songti SC",
  黑体: "SimHei, STHeiti, simhei",
  仿宋: "FangSong, STFangsong, simfang",
  小标宋体: "sSun",
  方正小标宋_gbk: "sSun",
  仿宋_gb2312: "FangSong, STFangsong, simfang",
  楷体_gb2312: "楷体, KaiTi, Kai, simkai",
  couriernew: "Courier New",
  "courier new": "Courier New"
};
const jt = function(t) {
  if (typeof t != "string" || !t.trim())
    return "sans-serif";
  N[t.toLowerCase()] && (t = N[t.toLowerCase()]);
  for (let e of Object.keys(N))
    if (t.toLowerCase().indexOf(e.toLowerCase()) != -1)
      return N[e];
  return t;
}, F = function(t) {
  if (t) {
    let e = t.split(" ");
    return {
      x: parseFloat(e[0]),
      y: parseFloat(e[1]),
      w: parseFloat(e[2]),
      h: parseFloat(e[3])
    };
  } else
    return null;
}, V = function(t) {
  return t.split(" ");
}, L = function(t) {
  if (t) {
    if (t.indexOf("#") !== -1)
      return t = t.replace(/#/g, ""), t = t.replace(/ /g, ""), t = "#" + t.toString(), t;
    let e = t.split(" ");
    return `rgb(${e[0]}, ${e[1]}, ${e[2]})`;
  } else
    return "rgb(0, 0, 0)";
}, P = function(t) {
  return {
    x: g(t.x),
    y: g(t.y),
    w: g(t.w),
    h: g(t.h)
  };
}, It = function(t, e, o) {
  const n = o[Object.keys(o)[0]].json["ofd:Area"];
  let i;
  if (n) {
    const a = n["ofd:PhysicalBox"];
    if (a)
      i = a;
    else {
      const l = n["ofd:ApplicationBox"];
      if (l)
        i = l;
      else {
        const f = n["ofd:ContentBox"];
        f && (i = f);
      }
    }
  } else {
    let a = e["ofd:CommonData"]["ofd:PageArea"];
    const l = a["ofd:PhysicalBox"];
    if (l)
      i = l;
    else {
      const f = a["ofd:ApplicationBox"];
      if (f)
        i = f;
      else {
        const c = a["ofd:ContentBox"];
        c && (i = c);
      }
    }
  }
  let s = i.split(" ");
  const r = (t - 10) / parseFloat(s[2]);
  return bt(r), z(r), i = F(i), i = P(i), i;
}, Ot = function(t, e) {
  const o = e[Object.keys(e)[0]].json["ofd:Area"];
  let n;
  if (o) {
    const i = o["ofd:PhysicalBox"];
    if (i)
      n = i;
    else {
      const s = o["ofd:ApplicationBox"];
      if (s)
        n = s;
      else {
        const r = o["ofd:ContentBox"];
        r && (n = r);
      }
    }
  } else {
    let i = t["ofd:CommonData"]["ofd:PageArea"];
    const s = i["ofd:PhysicalBox"];
    if (s)
      n = s;
    else {
      const r = i["ofd:ApplicationBox"];
      if (r)
        n = r;
      else {
        const a = i["ofd:ContentBox"];
        a && (n = a);
      }
    }
  }
  return n = F(n), n = P(n), n;
}, X = function(t, e, o) {
  let n = o?.fillColor ?? null, i = o?.strokeColor ?? null, s = o?.lineWith;
  const r = [], a = /* @__PURE__ */ new Set();
  for (let l = e; l && t?.[l] && !a.has(l); l = t[l].relative)
    a.add(l), r.push(t[l]);
  for (let l = r.length - 1; l >= 0; l--) {
    const f = r[l];
    f.FillColor && (n = L(f.FillColor)), f.StrokeColor && (i = L(f.StrokeColor)), f.LineWidth != null && f.LineWidth !== "" && (s = g(f.LineWidth));
  }
  return { fillColor: n, strokeColor: i, lineWith: s };
}, Z = function(t, e, o, n, i, s) {
  let r = [];
  const a = t[e["@_TemplateID"]].json["ofd:Content"]["ofd:Layer"];
  r = r.concat(a);
  for (let l of r)
    l && M(o, n, i, s, l, !1);
}, tt = function(t, e, o, n, i, s) {
  const r = Object.keys(e)[0], a = e[r].json["ofd:Template"];
  Array.isArray(a) ? a.forEach((c) => {
    c && Z(o, c, t, n, i, s);
  }) : a && Z(o, a, t, n, i, s);
  const l = e[r]?.json?.["ofd:Content"]?.["ofd:Layer"];
  let f = [];
  f = f.concat(l);
  for (let c of f)
    c && M(t, n, i, s, c, !1);
  if (e[r].stamp) {
    for (const c of e[r].stamp)
      if (c.type === "ofd")
        Dt(t, c.obj.pages, c.obj.tpls, !0, c.stamp.stampAnnot, c.obj.fontResObj, c.obj.drawParamResObj, c.obj.multiMediaResObj, c.stamp.sealObj.SES_Signature, c.stamp.signedInfo);
      else if (c.type === "png") {
        let u = P(c.obj.boundary);
        const d = Array.isArray(c.stamp.stampAnnot) ? c.stamp.stampAnnot[0].pfIndex : c.stamp.stampAnnot.pfIndex;
        let p = et(t.style.width, t.style.height, c.obj.img, u, c.obj.clip, !0, c.stamp.sealObj.SES_Signature, c.stamp.signedInfo, d);
        t.appendChild(p);
      }
  }
  if (e[r].annotation)
    for (const c of e[r].annotation)
      vt(t, c, n, i, s);
}, vt = function(t, e, o, n, i) {
  let s = document.createElement("div");
  s.setAttribute("style", `overflow: hidden;z-index:${e.pfIndex};position:relative;`);
  let r = e.appearance?.["@_Boundary"];
  if (r) {
    let l = P(F(r));
    s.setAttribute("style", `overflow: hidden;z-index:${e.pfIndex};position:absolute; left: ${l.x}px; top: ${l.y}px; width: ${l.w}px; height: ${l.h}px`);
  }
  const a = e.appearance;
  M(s, o, n, i, a, !1), t.appendChild(s);
}, Dt = function(t, e, o, n, i, s, r, a, l, f) {
  for (const c of e) {
    const u = Object.keys(c)[0];
    let d = { x: 0, y: 0, w: 0, h: 0 };
    i && (d = i.boundary);
    let p = P(d), m = document.createElement("div");
    m.setAttribute("name", "seal_img_div"), m.setAttribute("style", `cursor: pointer; overflow: hidden; position:absolute; left: ${p.x}px; top: ${p.y}px; width: ${p.w}px; height: ${p.h}px`), m.setAttribute("data-ses-signature", `${JSON.stringify(l || {})}`), m.setAttribute("data-signed-info", `${JSON.stringify(f || {})}`);
    const h = c[u].json["ofd:Template"];
    if (h) {
      const y = o[h["@_TemplateID"]].json["ofd:Content"]["ofd:Layer"];
      let b = [];
      b = b.concat(y);
      for (let I of b)
        I && M(m, s, r, a, I, n);
    }
    const $ = c[u].json["ofd:Content"]["ofd:Layer"];
    let C = [];
    C = C.concat($);
    for (let y of C)
      y && M(m, s, r, a, y, n);
    t.appendChild(m);
  }
}, M = function(t, e, o, n, i, s) {
  const r = X(o, i?.["@_DrawParam"], {
    fillColor: null,
    strokeColor: null,
    lineWith: g(0.353)
  });
  let a = r.fillColor, l = r.strokeColor, f = r.lineWith;
  const c = i?.["ofd:ImageObject"];
  let u = [];
  u = u.concat(c);
  for (const y of u)
    if (y) {
      let b = kt(t.style.width, t.style.height, n, y);
      t.appendChild(b);
    }
  const d = i?.["ofd:PathObject"];
  let p = [];
  p = p.concat(d);
  for (const y of p)
    if (y) {
      let b = Vt(o, y, a, l, f, s);
      t.appendChild(b);
    }
  const m = i?.["ofd:TextObject"];
  let h = [];
  h = h.concat(m);
  for (const y of h)
    if (y) {
      let b = Nt(o, e, y, a, l, f);
      t.appendChild(b);
    }
  const $ = i?.["ofd:PageBlock"];
  let C = [];
  C = C.concat($);
  for (const y of C)
    y && M(t, e, o, n, y, s);
}, Lt = function(t) {
  if (!t)
    return null;
  const e = String(t).trim().split(/\s+/).map(Number);
  return e.length === 6 && e.every((o) => Number.isFinite(o)) ? e : null;
}, Mt = function(t) {
  const e = F(t["@_Boundary"]), o = P(e), n = Lt(t["@_CTM"]);
  if (!n)
    return { boundary: o, matrix: null };
  const [i, s, r, a, l, f] = n;
  return Math.abs(s) < 1e-6 && Math.abs(r) < 1e-6 ? { boundary: P({
    x: e.x + Math.min(l, l + i),
    y: e.y + Math.min(f, f + a),
    w: Math.abs(i),
    h: Math.abs(a)
  }), matrix: null, flipX: i < 0, flipY: a < 0 } : {
    boundary: o,
    matrix: [i, s, r, a, e.x + l, e.y + f]
  };
}, kt = function(t, e, o, n) {
  const { boundary: i, matrix: s, flipX: r, flipY: a } = Mt(n), l = n["@_ResourceID"], f = o ? o[l] : null;
  if (!f || typeof f != "object")
    return Tt(i, n.pfIndex);
  let c;
  if (f.format === "gbig2") {
    const u = f.img, d = f.width, p = f.height;
    if (c = Et(u, d, p), s) return Q(c, s, n.pfIndex);
    c.setAttribute("style", `position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;height:${i.h}px;z-index:${n.pfIndex}`);
  } else {
    if (s)
      return c = document.createElement("img"), c.src = f.img, Q(c, s, n.pfIndex);
    c = et(t, e, f.img, i, !1, !1, null, null, n.pfIndex);
  }
  return (r || a) && (c.style.transform = `scale(${r ? -1 : 1}, ${a ? -1 : 1})`), c;
}, Q = function(t, e, o) {
  const [n, i, s, r, a, l] = e, f = g(1);
  return t.setAttribute("style", `position:absolute;left:0;top:0;width:${f}px;height:${f}px;transform-origin:0 0;transform:matrix(${n}, ${i}, ${s}, ${r}, ${g(a)}, ${g(l)});z-index:${o}`), t;
}, Tt = function(t, e) {
  let o = document.createElement("div");
  return o.setAttribute("style", `overflow: hidden; position: absolute; left: ${t.x}px; top: ${t.y}px; width: ${t.w}px; height: ${t.h}px;z-index: ${e}`), o;
}, Et = function(t, e, o) {
  const n = new Uint8ClampedArray(4 * e * o);
  for (var i = 0; i < t.length; i++)
    n[4 * i] = t[i], n[4 * i + 1] = t[i], n[4 * i + 2] = t[i], n[4 * i + 3] = 255;
  let s = new ImageData(n, e, o), r = document.createElement("canvas");
  return r.width = e, r.height = o, r.getContext("2d").putImageData(s, 0, 0), r;
}, et = function(t, e, o, n, i, s, r, a, l) {
  let f = document.createElement("div");
  s && (f.setAttribute("name", "seal_img_div"), f.setAttribute("data-ses-signature", `${JSON.stringify(r || {})}`), f.setAttribute("data-signed-info", `${JSON.stringify(a || {})}`));
  let c = document.createElement("img");
  c.src = o, c.setAttribute("width", "100%"), c.setAttribute("height", "100%"), f.appendChild(c);
  let u = "";
  return i && (i = P(i), u = `clip: rect(${i.y}px, ${i.w + i.x}px, ${i.h + i.y}px, ${i.x}px)`), f.setAttribute("style", `cursor: pointer; overflow: hidden; position: absolute; left: ${n.x}px; top: ${n.y}px; width: ${n.w}px; height: ${n.h}px; ${u};z-index: ${l}`), f;
}, G = (t, e) => t == null ? e : t === !0 || t === 1 || t === "true" || t === "1", Nt = function(t, e, o, n, i, s) {
  let r = 1, a = F(o["@_Boundary"]);
  a = P(a);
  const l = o["@_CTM"], f = o["@_HScale"], c = o["@_Font"], u = o["@_Weight"], d = g(parseFloat(o["@_Size"]));
  let p = [];
  p = p.concat(o["ofd:TextCode"]);
  const m = Ct(p);
  let h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  h.setAttribute("version", "1.1");
  const $ = X(t, o["@_DrawParam"], {
    fillColor: n,
    strokeColor: i,
    lineWith: s
  });
  n = $.fillColor, i = $.strokeColor;
  const C = G(o["@_Fill"], !0), y = G(o["@_Stroke"], !1), b = o["ofd:FillColor"];
  if (b) {
    n = L(b["@_Value"]);
    let x = b["@_Alpha"];
    x && (r = x > 1 ? x / 255 : x);
  }
  const I = n || i || "rgb(0, 0, 0)", k = o["ofd:StrokeColor"];
  let E = 1;
  if (k) {
    i = L(k["@_Value"]);
    const x = k["@_Alpha"];
    x != null && x !== "" && (E = Number(x) / 255);
  }
  const S = o["@_LineWidth"], dt = S == null || S === "" ? $.lineWith ?? g(0.353) : g(S);
  for (const x of m)
    if (x && !isNaN(x.x)) {
      let A = document.createElementNS("http://www.w3.org/2000/svg", "text");
      if (A.setAttribute("x", x.xPositions?.join(" ") || x.x), A.setAttribute("y", x.yPositions?.join(" ") || x.y), A.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"), A.textContent = x.text, l) {
        const O = V(l);
        A.setAttribute("transform", `matrix(${O[0]} ${O[1]} ${O[2]} ${O[3]} ${g(O[4])} ${g(O[5])})`);
      }
      f && A.setAttribute("transform", `matrix(${f}, 0, 0, 1, ${(1 - f) * x.x}, 0)`), A.setAttribute("fill", C ? I : "none"), A.setAttribute("fill-opacity", r), y && (A.setAttribute("stroke", i || "rgb(0, 0, 0)"), A.setAttribute("stroke-width", dt), A.setAttribute("stroke-opacity", E)), A.setAttribute("style", `white-space:pre;font-weight: ${u};font-size:${d}px;font-family: ${jt(e[c])};color:${I};`), h.appendChild(A);
    }
  let gt = a.w, mt = a.h, yt = a.x, ht = a.y;
  return h.setAttribute("style", `overflow:visible;position:absolute;width:${gt}px;height:${mt}px;left:${yt}px;top:${ht}px;z-index:${o.pfIndex}`), h;
}, nt = function(t) {
  let e = "";
  for (const o of t)
    o.type === "M" ? e += `M${o.x} ${o.y} ` : o.type === "L" ? e += `L${o.x} ${o.y} ` : o.type === "Q" ? e += `Q${o.x1} ${o.y1} ${o.x2} ${o.y2} ` : o.type === "B" ? e += `C${o.x1} ${o.y1} ${o.x2} ${o.y2} ${o.x3} ${o.y3} ` : o.type === "C" && (e += "Z");
  return e;
}, Rt = function(t, e) {
  const o = e?.["ofd:Path"], n = o?.["ofd:AbbreviatedData"];
  if (!o || !n)
    return;
  const i = q(U(n)), s = document.createElementNS("http://www.w3.org/2000/svg", "path");
  s.setAttribute("d", nt(i));
  const r = o["@_CTM"];
  if (r) {
    const a = V(r);
    s.setAttribute("transform", `matrix(${a[0]} ${a[1]} ${a[2]} ${a[3]} ${g(a[4])} ${g(a[5])})`);
  }
  t.appendChild(s);
}, Wt = function(t, e, o) {
  const n = o?.["ofd:Clip"];
  if (!n)
    return e;
  let i = [];
  i = i.concat(n);
  let s = null, r = e, a = 0;
  for (const l of i) {
    const f = l?.["ofd:Area"];
    if (!l || !f)
      continue;
    s || (s = document.createElementNS("http://www.w3.org/2000/svg", "defs"), t.appendChild(s));
    const c = document.createElementNS("http://www.w3.org/2000/svg", "clipPath"), u = `ofd-clip-${a++}-${Math.random().toString(36).slice(2, 8)}`;
    c.setAttribute("id", u);
    let d = [];
    d = d.concat(f);
    for (const m of d)
      m && Rt(c, m);
    s.appendChild(c);
    const p = document.createElementNS("http://www.w3.org/2000/svg", "g");
    p.setAttribute("clip-path", `url(#${u})`), p.appendChild(r), r = p;
  }
  return r;
}, Vt = function(t, e, o, n, i, s) {
  let r = F(e["@_Boundary"]);
  r = P(r);
  let a = e["@_LineWidth"];
  const l = e["ofd:AbbreviatedData"], f = q(U(l)), c = e["@_CTM"];
  let u = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  u.setAttribute("version", "1.1");
  let d = document.createElementNS("http://www.w3.org/2000/svg", "path");
  a && (i = g(a));
  const p = e["@_DrawParam"];
  p && (a = t[p]?.LineWidth, a && (i = g(a)));
  const m = X(t, p, {
    fillColor: o,
    strokeColor: n
  });
  if (o = m.fillColor, n = m.strokeColor, c) {
    const S = V(c);
    d.setAttribute("transform", `matrix(${S[0]} ${S[1]} ${S[2]} ${S[3]} ${g(S[4])} ${g(S[5])})`);
  }
  let h = "";
  const $ = e["ofd:StrokeColor"];
  $ && (n = L($["@_Value"]));
  let C = "fill: none;";
  const y = e["ofd:FillColor"];
  y && (o = L(y["@_Value"])), i > 0 && !n && (n = o, n || (n = "rgb(0, 0, 0)")), h = `stroke:${n};stroke-width:${i}px;`, e["@_Stroke"] == "false" && (h = ""), e["@_Fill"] != "false" && (C = `fill:${s ? "none" : o || "none"};`), d.setAttribute("style", `${h};${C}`), d.setAttribute("d", nt(f)), u.appendChild(Wt(u, d, e["ofd:Clips"]));
  let b = s ? r.w : Math.ceil(r.w), I = s ? r.h : Math.ceil(r.h), k = r.x, E = r.y;
  return u.setAttribute("style", `overflow:visible;position:absolute;width:${b}px;height:${I}px;left:${k}px;top:${E}px;z-index:${e.pfIndex}`), u;
}, Xt = async function(...t) {
  let e;
  for (let o = 0; o < t.length; o += 1)
    e = await t[o].call(this, e);
  return e;
}, ot = Xt, Jt = () => {
  globalThis.global || (globalThis.global = globalThis), globalThis.xmlParseFlag = 0;
}, Kt = function(t, e, o) {
  if (Object.prototype.hasOwnProperty.call(t, e)) {
    t[e] = Array.isArray(t[e]) ? t[e].concat(o) : [t[e], o];
    return;
  }
  t[e] = o;
}, it = function(t, e = !1) {
  const { namespaceURI: o, localName: n, nodeName: i, prefix: s } = t;
  return o === "http://www.ofdspec.org" || o === "http://www.ofdspec.org/2016" || e && !o && !s && !i.includes(":") ? `ofd:${n || i}` : s === "ofd" && o ? `{${o}}${n}` : i;
}, rt = function(t, e, o, n) {
  const i = e.attributeNamePrefix ?? "@_", s = {}, r = n.startsWith("ofd:");
  if (e.ignoreAttributes !== !0)
    for (const c of Array.from(t.attributes || []))
      s[`${i}${c.name}`] = c.value;
  const a = [];
  for (const c of Array.from(t.childNodes || [])) {
    if (c.nodeType === 1) {
      const u = o ? o.next++ : void 0, d = it(c, r), p = rt(c, e, o, d);
      p && typeof p == "object" && u !== void 0 && (p.pfIndex = u), Kt(s, d, p);
      continue;
    }
    (c.nodeType === 3 || c.nodeType === 4) && a.push(c.nodeValue || "");
  }
  const l = a.join(""), f = n === "ofd:TextCode" ? l : l.trim();
  if (f) {
    if (Object.keys(s).length === 0)
      return f;
    s["#text"] = f;
  }
  return s;
}, Zt = function(t) {
  return String(t || "").replace(/^\uFEFF/, "").replace(/^\u00EF\u00BB\u00BF/, "");
}, Qt = function(t, e = {}) {
  const o = globalThis.DOMParser;
  if (typeof o != "function")
    throw new Error("OFD XML parser requires DOMParser in the current runtime");
  const n = new o().parseFromString(Zt(t), "application/xml"), i = n.getElementsByTagName("parsererror")[0];
  if (i)
    throw new Error(i.textContent || "OFD XML parse failed");
  const s = n.documentElement;
  if (!s)
    return {};
  const r = it(s);
  return { [r]: rt(s, e, { next: 0 }, r) };
}, W = function(t) {
  return t ? Array.isArray(t) ? t : [t] : [];
}, J = function(t, e) {
  let o = [];
  for (const n of W(t))
    n && (o = o.concat(W(n[e])));
  return o;
}, H = /* @__PURE__ */ new WeakMap(), w = function(t) {
  if (!t)
    return "";
  let e = String(t).replace(/\\/g, "/").trim();
  try {
    e = decodeURIComponent(e);
  } catch {
  }
  e = e.replace(/^\/+/, "").replace(/^\.\//, "").replace(/\/+/g, "/");
  const o = [];
  for (const n of e.split("/"))
    if (!(!n || n === ".")) {
      if (n === "..") {
        o.pop();
        continue;
      }
      o.push(n);
    }
  return o.join("/");
}, _ = function(...t) {
  return w(t.filter(Boolean).join("/"));
}, D = function(t, e) {
  const o = w(t).toLowerCase(), n = w(e).toLowerCase();
  return o === n || o.startsWith(`${n}/`);
}, B = function(t, e) {
  for (const o of W(e)) {
    const n = w(o);
    if (!n) continue;
    if (Object.hasOwn(t.files, n)) return t.files[n];
    let i = H.get(t);
    if (!i) {
      i = /* @__PURE__ */ new Map();
      for (const r of Object.keys(t.files))
        i.set(w(r).toLowerCase(), t.files[r]);
      H.set(t, i);
    }
    const s = i.get(n.toLowerCase());
    if (s) return s;
  }
  return null;
}, K = function(t, e) {
  const o = w(t);
  return !o || !e || /^[\\/]/.test(String(t).trim()) || D(o, e) ? o : _(e, t);
}, Gt = function(t, e, o, n) {
  const i = w(t), s = w(e), r = String(t || "").replace(/\\/g, "/").trim(), a = String(e || "").replace(/\\/g, "/").trim(), l = w(n).split("/").slice(0, -1).join("/"), f = a.startsWith("/") ? w(a) : _(l, a), c = r.startsWith("/") ? i : _(f, r), u = [i];
  s && !D(i, s) && u.push(_(s, i));
  const d = [];
  for (const p of u)
    d.push(p), p && !D(p, o) && d.push(_(o, p));
  return [...new Set([c, ...d].filter(Boolean))];
}, Ht = function(t) {
  const e = t ? t.toLowerCase() : "";
  return e === "jpg" || e === "jpeg" ? "image/jpeg" : e === "gif" ? "image/gif" : e === "bmp" ? "image/bmp" : e === "webp" ? "image/webp" : "image/png";
}, st = function(t) {
  return new Promise((e, o) => {
    xt.loadAsync(t).then(function(n) {
      e(n);
    }, function(n) {
      o(n);
    });
  });
}, at = async function(t) {
  const e = await j(t, "OFD.xml"), o = W(e.json["ofd:OFD"]?.["ofd:DocBody"]);
  if (!o.length) throw new Error("OFD.xml is missing an OFD DocBody");
  return [t, o];
}, ct = async function([t, e]) {
  let o = [];
  for (let n of e)
    if (n) {
      let i = await qt(t, n);
      i = await zt(i), i = await ee(i), i = await ne(i), i = await oe(i), i = await ie(i), o.push(i);
    }
  return o;
}, Yt = function(t) {
  let o = "";
  for (let n = 0; n < t.length; n += 32768) {
    const i = t.subarray(n, n + 32768);
    o += String.fromCharCode.apply(null, i);
  }
  return btoa(o);
}, Ut = function(t) {
  const e = String(t || "").toLowerCase();
  return e === "jpg" || e === "jpeg" ? "image/jpeg" : e === "gif" ? "image/gif" : e === "bmp" ? "image/bmp" : "image/png";
}, qt = async function(t, e) {
  let o = e["ofd:DocRoot"];
  o = w(T(o));
  const n = o.split("/").slice(0, -1).join("/"), i = e["ofd:Signatures"], s = await re(t, i, n);
  let r = {};
  for (const a of s)
    if (a.sealObj && Object.keys(a.sealObj).length > 0) {
      if (a.sealObj.type === "ofd")
        try {
          const l = await ae(a);
          let f = [];
          f = f.concat(a.stampAnnot);
          for (const c of f)
            if (c) {
              c.boundary = F(c["@_Boundary"]), c.pageRef = c["@_PageRef"];
              for (let u of l)
                r[c["@_PageRef"]] || (r[c["@_PageRef"]] = []), r[c["@_PageRef"]].push({
                  type: "ofd",
                  obj: u,
                  stamp: { ...a, stampAnnot: c }
                });
            }
        } catch (l) {
          console.warn("[ofd] nested OFD seal parse failed", l);
        }
      else if (a.sealObj.ofdArray?.length) {
        let f = `data:${Ut(a.sealObj.type)};base64,` + Yt(a.sealObj.ofdArray), c = [];
        c = c.concat(a.stampAnnot);
        for (const u of c)
          if (u) {
            const d = { img: f, pageId: u["@_PageRef"], boundary: F(u["@_Boundary"]), clip: F(u["@_Clip"]) };
            r[u["@_PageRef"]] || (r[u["@_PageRef"]] = []), r[u["@_PageRef"]].push({ type: "png", obj: d, stamp: a });
          }
      }
    }
  return [t, n, o, r];
}, zt = async function([t, e, o, n]) {
  const s = (await j(t, o)).json["ofd:Document"];
  let r = s["ofd:Annotations"], a = [], l;
  r && (r.indexOf("/") !== -1 && (l = r.substring(0, r.indexOf("/"))), r.indexOf(e) === -1 && (r = `${e}/${r}`), B(t, r) && (r = await j(t, r), a = a.concat(r.json["ofd:Annotations"]["ofd:Page"])));
  const f = await te(l, a, e, t);
  return [t, e, s, n, f];
}, te = async function(t, e, o, n) {
  let i = {};
  for (let s of e) {
    if (!s)
      continue;
    const r = s["@_PageID"];
    let a = s["ofd:FileLoc"];
    if (a && (a = w(T(a)), t && a.indexOf(t) === -1 && (a = `${t}/${a}`), a.indexOf(o) === -1 && (a = `${o}/${a}`), B(n, a))) {
      const l = await j(n, a);
      let f = [];
      f = f.concat(l.json["ofd:PageAnnot"]["ofd:Annot"]), i[r] || (i[r] = []);
      for (let c of f) {
        if (!c)
          continue;
        const u = c["@_Type"], d = c["@_Visible"] ? c["@_Visible"] : !0, p = c["ofd:Appearance"];
        let m = { type: u, appearance: p, visible: d };
        i[r].push(m);
      }
    }
  }
  return i;
}, ee = async function([t, e, o, n, i]) {
  let s = o["ofd:CommonData"]["ofd:DocumentRes"], r = {}, a = {}, l = {};
  if (s && (s = K(s, e), B(t, s))) {
    const c = (await j(t, s)).json["ofd:Res"];
    r = await lt(c), a = await ft(c), l = await ut(t, c, e, s);
  }
  return [t, e, o, n, i, r, a, l];
}, ne = async function([t, e, o, n, i, s, r, a]) {
  let l = o["ofd:CommonData"]["ofd:PublicRes"];
  if (l && (l = K(l, e), B(t, l))) {
    const c = (await j(t, l)).json["ofd:Res"];
    let u = await lt(c);
    s = Object.assign(s, u);
    let d = await ft(c);
    r = Object.assign(r, d);
    let p = await ut(t, c, e, l);
    a = Object.assign(a, p);
  }
  return [t, e, o, n, i, s, r, a];
}, oe = async function([t, e, o, n, i, s, r, a]) {
  let l = o["ofd:CommonData"]["ofd:TemplatePage"], f = [];
  f = f.concat(l);
  let c = {};
  for (const u of f)
    if (u) {
      let d = await pt(t, u, e);
      c[Object.keys(d)[0]] = d[Object.keys(d)[0]];
    }
  return [t, e, o, n, i, c, s, r, a];
}, ie = async function([t, e, o, n, i, s, r, a, l]) {
  let f = o["ofd:Pages"]["ofd:Page"], c = [];
  c = c.concat(f);
  let u = [];
  for (const d of c)
    if (d) {
      let p = await pt(t, d, e);
      const m = Object.keys(p)[0], h = n[m];
      h && (p[m].stamp = h);
      const $ = i[m];
      $ && (p[m].annotation = $), u.push(p);
    }
  return {
    doc: e,
    document: o,
    pages: u,
    tpls: s,
    stampAnnot: n,
    fontResObj: r,
    drawParamResObj: a,
    multiMediaResObj: l
  };
}, lt = async function(t) {
  const e = t["ofd:Fonts"];
  let o = {};
  if (e) {
    let n = J(e, "ofd:Font");
    for (const i of n)
      i && (i["@_FamilyName"] ? o[i["@_ID"]] = i["@_FamilyName"] : o[i["@_ID"]] = i["@_FontName"]);
  }
  return o;
}, ft = async function(t) {
  const e = t["ofd:DrawParams"];
  let o = {};
  if (e) {
    let n = J(e, "ofd:DrawParam");
    for (const i of n)
      i && (o[i["@_ID"]] = {
        LineWidth: i["@_LineWidth"],
        FillColor: i["ofd:FillColor"] ? i["ofd:FillColor"]["@_Value"] : "",
        StrokeColor: i["ofd:StrokeColor"] ? i["ofd:StrokeColor"]["@_Value"] : "",
        relative: i["@_Relative"]
      });
  }
  return o;
}, Y = (t) => /^(?:jb2|jbig2|gbig2)$/i.test(String(t || "").trim()), ut = async function(t, e, o, n) {
  const i = e["ofd:MultiMedias"], s = {};
  if (!i) return s;
  for (const r of J(i, "ofd:MultiMedia")) {
    if (!r?.["ofd:MediaFile"]) continue;
    const a = Gt(r["ofd:MediaFile"], e["@_BaseLoc"], o, n), l = r["@_ID"];
    if (r["@_Type"]?.toLowerCase() !== "image") {
      s[l] = a[0];
      continue;
    }
    const f = B(t, a);
    if (!f) continue;
    const c = r["@_Format"]?.trim(), u = St(a[0]);
    if (Y(c) || Y(u))
      s[l] = await ce(f);
    else {
      const d = (c || u || "png").toLowerCase(), p = `data:${Ht(d)};base64,${await f.async("base64")}`;
      s[l] = { img: p, format: d };
    }
  }
  return s;
}, pt = async function(t, e, o) {
  let n = e["@_BaseLoc"];
  n = K(n, o);
  const i = await j(t, n);
  let s = {};
  return s[e["@_ID"]] = { json: i.json["ofd:Page"], xml: i.xml }, s;
}, re = async function(t, e, o) {
  let n = [];
  if (!e)
    return n;
  try {
    let i = w(T(e));
    if (D(i, o) || (i = _(o, i)), !B(t, i))
      return n;
    let r = (await j(t, i)).json["ofd:Signatures"]["ofd:Signature"], a = [];
    a = a.concat(r);
    for (const l of a)
      if (l)
        try {
          let f = w(T(l["@_BaseLoc"])), c = l["@_ID"];
          f && f.indexOf("Signs") === -1 && !D(f, o) && (f = _("Signs", f)), D(f, o) || (f = _(o, f));
          const u = await se(t, f, c);
          u && n.push(u);
        } catch (f) {
          console.warn("[ofd] signature entry parse failed", l?.["@_ID"], f);
        }
  } catch (i) {
    console.warn("[ofd] signatures.xml parse failed", i);
  }
  return n;
}, se = async function(t, e, o) {
  const n = await j(t, e);
  let i = n.json["ofd:Signature"]["ofd:SignedValue"];
  if (i == null)
    return null;
  i = w(T(String(i)));
  let s = B(t, i);
  if (s || (i = _(e.substring(0, e.lastIndexOf("/")), i), s = B(t, i)), !s)
    return console.warn("[ofd] SignedValue not found", i), null;
  const { parseSesSignature: r } = await import("./ses_signature_parser-RAfae62r.js"), a = await r(t, s.name);
  if (!a || !Object.keys(a).length)
    return null;
  const l = n.json["ofd:Signature"]["ofd:SignedInfo"] || {};
  return {
    stampAnnot: l["ofd:StampAnnot"],
    sealObj: a,
    signedInfo: {
      signatureID: o,
      VerifyRet: a.verifyRet,
      VerificationStatus: a.verificationStatus || "not-verified",
      Provider: l["ofd:Provider"],
      SignatureMethod: l["ofd:SignatureMethod"],
      SignatureDateTime: l["ofd:SignatureDateTime"]
    }
  };
}, ae = function(t) {
  return new Promise((e, o) => {
    ot.call(this, async () => await st(t.sealObj.ofdArray), at, ct).then((n) => {
      e(n);
    }).catch((n) => {
      o(n);
    });
  });
}, j = async function(t, e) {
  const o = B(t, e);
  if (!o)
    throw new Error(`OFD XML resource not found: ${w(e)}`);
  const n = await o.async("string");
  Jt();
  try {
    const i = Qt(n, {
      attributeNamePrefix: "@_",
      ignoreAttributes: !1,
      parseNodeValue: !1,
      trimValues: !1
    });
    return { xml: n, json: i };
  } catch (i) {
    throw new Error(`OFD XML parse failed (${w(e)}): ${i.message}`);
  }
}, ce = async function(t) {
  const [{ Jbig2Image: e }, o] = await Promise.all([
    import("./jbig2-5_Hn5E4y.js"),
    t.async("uint8array")
  ]), n = new e();
  return { img: n.parse(o), width: n.width, height: n.height, format: "gbig2" };
}, ue = function(t) {
  t.ofd instanceof File || t.ofd instanceof Blob || t.ofd instanceof ArrayBuffer ? le(t) : t.fail?.(new Error("OFD 预览只接收 File、Blob 或 ArrayBuffer 数据"));
}, le = function(t) {
  ot.call(this, async () => await st(t.ofd), at, ct).then((e) => {
    t.success && t.success(e);
  }).catch((e) => {
    t.fail && t.fail(e);
  });
}, pe = function(t, e) {
  let o = [];
  if (!e)
    return o;
  for (const n of e.pages) {
    let i = It(t, e.document, n);
    const s = Object.keys(n)[0];
    let r = document.createElement("div");
    r.id = s, r.setAttribute("style", `margin-bottom: 20px;position: relative;width:${i.w}px;height:${i.h}px;background: white;overflow:hidden;`), tt(r, n, e.tpls, e.fontResObj, e.drawParamResObj, e.multiMediaResObj), o.push(r);
  }
  return o;
}, de = function(t) {
  let e = [];
  if (!t)
    return e;
  for (const o of t.pages) {
    let n = Ot(t.document, o);
    const i = Object.keys(o)[0];
    let s = document.createElement("div");
    s.id = i, s.setAttribute("style", `margin-bottom: 20px;position: relative;width:${n.w}px;height:${n.h}px;background: white;overflow:hidden;`), tt(s, o, t.tpls, t.fontResObj, t.drawParamResObj, t.multiMediaResObj), e.push(s);
  }
  return e;
}, ge = function(t) {
  return t?.arr, !1;
}, me = function(t) {
  z(t);
}, ye = function() {
  return $t();
};
export {
  It as calPageBox,
  Ot as calPageBoxScale,
  ge as digestCheck,
  ye as getPageScale,
  ue as parseOfdDocument,
  pe as renderOfd,
  de as renderOfdByScale,
  tt as renderPage,
  me as setPageScale
};
