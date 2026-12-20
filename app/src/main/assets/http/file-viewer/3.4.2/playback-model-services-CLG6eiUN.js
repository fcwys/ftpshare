async function m({ svg: r, copy: g, width: a, height: n }) {
  let c = r.ownerDocument, l = c.defaultView, i = new l.Image();
  i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new l.XMLSerializer().serializeToString(g)), await i.decode();
  let o = c.createElement("canvas");
  o.width = a, o.height = n;
  let s = o.getContext("2d");
  if (!s) throw Error("Missing drawing context");
  if (s.drawImage(i, 0, 0), !!s.getImageData(a >> 1, n >> 1, 1, 1).data[3]) return o;
}
var w = class {
  constructor() {
    this.generation = 0, this.copies = /* @__PURE__ */ new Set();
  }
  async paint(r, g) {
    var a, n, c;
    let l = this.generation, i = (a = r.closest(".slide")) == null ? void 0 : a.querySelector(":scope > .slide-background");
    if (!(i != null && i.querySelector("image[filter]"))) return;
    let o = "[data-pptx-duotone] + svg.drawing";
    if (i.querySelector(o) && (n = g.closest(".slide")) != null && n.querySelector(":scope > .slide-background " + o)) return;
    let { drawing: s } = await import("./drawing-duotone-Duri6Y5v.js");
    if (l !== this.generation) return;
    let e = s(r);
    if (!e) return;
    let h = s(g);
    if (!h || !e.copy.isEqualNode(h.copy)) return;
    (c = this.cache) != null && c.key.isEqualNode(e.copy) || (this.cache = { key: e.copy, bitmap: m(e).catch(() => {
    }) });
    let p = this.cache, d = await p.bitmap;
    if (!d) {
      this.cache === p && (this.cache = void 0);
      return;
    }
    if (!(l !== this.generation || !e.svg.isConnected || !h.svg.isConnected)) for (let { svg: u } of [e, h]) {
      let t = u === e.svg ? d : d.cloneNode(!1);
      if (t !== d) {
        let f = t.getContext("2d");
        if (!f) continue;
        f.drawImage(d, 0, 0);
      }
      t.style.cssText = u.style.cssText, t.style.position = "absolute", t.setAttribute("aria-hidden", "true"), t.dataset.pptxBackdrop = "", u.before(t), this.copies.add(t);
    }
  }
  restore() {
    this.generation++;
    for (let r of this.copies) r.remove();
    this.copies.clear();
  }
}, y = { backdrop: () => new w(), clip: () => import("./playback-model-clip-H29gk-8G.js") };
export {
  y as modelServices
};
