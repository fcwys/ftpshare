import { t as F } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { n as g, I as $, a8 as z, a as T, R as B, T as E, k as W, S as D, F as j, B as A, b as I, E as R, J as H, v as O } from "./engine-Cqwba5Lg.js";
import { j as Y } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var x, L = H.packet, C = (x = class {
  constructor() {
    this.packet = [], this.setAccTitle = E, this.getAccTitle = W, this.setDiagramTitle = D, this.getDiagramTitle = j, this.getAccDescription = A, this.setAccDescription = I;
  }
  getConfig() {
    const t = $({
      ...L,
      ...R().packet
    });
    return t.showBits && (t.paddingY += 10), t;
  }
  getPacket() {
    return this.packet;
  }
  pushWord(t) {
    t.length > 0 && this.packet.push(t);
  }
  clear() {
    O(), this.packet = [];
  }
}, g(x, "PacketDB"), x), M = 1e4, N = /* @__PURE__ */ g((t, e) => {
  F(t, e);
  let r = -1, s = [], i = 1;
  const { bitsPerRow: n } = e.getConfig();
  for (let { start: a, end: o, bits: d, label: b } of t.blocks) {
    if (a !== void 0 && o !== void 0 && o < a) throw new Error(`Packet block ${a} - ${o} is invalid. End must be greater than start.`);
    if (a ?? (a = r + 1), a !== r + 1) throw new Error(`Packet block ${a} - ${o ?? a} is not contiguous. It should start from ${r + 1}.`);
    if (d === 0) throw new Error(`Packet block ${a} is invalid. Cannot have a zero bit field.`);
    for (o ?? (o = a + (d ?? 1) - 1), d ?? (d = o - a + 1), r = o, B.debug(`Packet block ${a} - ${r} with label ${b}`); s.length <= n + 1 && e.getPacket().length < M; ) {
      const [c, p] = X({
        start: a,
        end: o,
        bits: d,
        label: b
      }, i, n);
      if (s.push(c), c.end + 1 === i * n && (e.pushWord(s), s = [], i++), !p) break;
      ({ start: a, end: o, bits: d, label: b } = p);
    }
  }
  e.pushWord(s);
}, "populate"), X = /* @__PURE__ */ g((t, e, r) => {
  if (t.start === void 0) throw new Error("start should have been set during first phase");
  if (t.end === void 0) throw new Error("end should have been set during first phase");
  if (t.start > t.end) throw new Error(`Block start ${t.start} is greater than block end ${t.end}.`);
  if (t.end + 1 <= e * r) return [t, void 0];
  const s = e * r - 1, i = e * r;
  return [{
    start: t.start,
    end: s,
    label: t.label,
    bits: s - t.start
  }, {
    start: i,
    end: t.end,
    label: t.label,
    bits: t.end - i
  }];
}, "getNextFittingBlock"), v = {
  parser: { yy: void 0 },
  parse: /* @__PURE__ */ g(async (t) => {
    const e = await Y("packet", t), r = v.parser?.yy;
    if (!(r instanceof C)) throw new Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");
    B.debug(e), N(e, r);
  }, "parse")
}, q = /* @__PURE__ */ g((t, e, r, s) => {
  const i = s.db, n = i.getConfig(), { rowHeight: a, paddingY: o, bitWidth: d, bitsPerRow: b } = n, c = i.getPacket(), p = i.getDiagramTitle(), w = a + o, l = w * (c.length + 1) - (p ? 0 : a), h = d * b + 2, k = z(e);
  k.attr("viewBox", `0 0 ${h} ${l}`), T(k, l, h, n.useMaxWidth);
  for (const [f, u] of c.entries()) J(k, u, f, n);
  k.append("text").text(p).attr("x", h / 2).attr("y", l - w / 2).attr("dominant-baseline", "middle").attr("text-anchor", "middle").attr("class", "packetTitle");
}, "draw"), J = /* @__PURE__ */ g((t, e, r, { rowHeight: s, paddingX: i, paddingY: n, bitWidth: a, bitsPerRow: o, showBits: d, bitOrder: b }) => {
  const c = t.append("g"), p = r * (s + n) + n, w = b === "descending";
  for (const l of e) {
    const h = l.end - l.start + 1, k = l.start % o, f = (w ? o - k - h : k) * a + 1, u = h * a - i;
    if (c.append("rect").attr("x", f).attr("y", p).attr("width", u).attr("height", s).attr("class", "packetBlock"), c.append("text").attr("x", f + u / 2).attr("y", p + s / 2).attr("class", "packetLabel").attr("dominant-baseline", "middle").attr("text-anchor", "middle").text(l.label), !d) continue;
    const [P, S] = w ? [l.end, l.start] : [l.start, l.end], m = h === 1, y = p - 2;
    c.append("text").attr("x", f + (m ? u / 2 : 0)).attr("y", y).attr("class", "packetByte start").attr("dominant-baseline", "auto").attr("text-anchor", m ? "middle" : "start").text(P), m || c.append("text").attr("x", f + u).attr("y", y).attr("class", "packetByte end").attr("dominant-baseline", "auto").attr("text-anchor", "end").text(S);
  }
}, "drawWord"), K = { draw: q }, U = {
  byteFontSize: "10px",
  startByteColor: "black",
  endByteColor: "black",
  labelColor: "black",
  labelFontSize: "12px",
  titleColor: "black",
  titleFontSize: "14px",
  blockStrokeColor: "black",
  blockStrokeWidth: "1",
  blockFillColor: "#efefef"
}, Z = {
  parser: v,
  get db() {
    return new C();
  },
  renderer: K,
  styles: /* @__PURE__ */ g(({ packet: t } = {}) => {
    const e = $(U, t);
    return `
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`;
  }, "styles")
};
export {
  Z as diagram
};
