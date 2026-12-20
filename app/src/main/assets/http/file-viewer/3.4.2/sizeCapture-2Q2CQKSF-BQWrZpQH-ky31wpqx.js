import { n } from "./engine-Cqwba5Lg.js";
var c = 1;
function s(i) {
  return `edge-label-${i.start}-${i.end}-${i.id}`;
}
n(s, "edgeLabelFixtureId");
function l(i) {
  return `group-title-${i.id}`;
}
n(l, "groupTitleFixtureId");
function u() {
  if (!(typeof globalThis > "u"))
    return globalThis;
}
n(u, "getCaptureGlobal");
function m() {
  return !!u()?.mermaidCaptureSizes;
}
n(m, "shouldCaptureSizes");
function h() {
  return typeof location > "u" ? "browser-dev" : `${location.pathname}${location.search}`;
}
n(h, "capturedFromLocation");
function p(i, r) {
  const t = u();
  if (!t) return;
  const o = r.node(), e = ((o && "ownerSVGElement" in o ? o.ownerSVGElement : null) ?? o)?.id ?? "(unknown)";
  t.mermaidCapturedSizes ?? (t.mermaidCapturedSizes = []);
  const a = {
    svgId: e,
    sizes: i
  };
  t.mermaidCapturedSizes.push(a), t.mermaidLastCapturedSizes = a;
}
n(p, "emitCapturedSizes");
function f(i, r) {
  const t = [];
  for (const e of r.nodes)
    e.isGroup || t.push({
      id: e.id,
      width: e.width ?? 0,
      height: e.height ?? 0
    });
  const o = new Set(t.map((e) => e.id));
  for (const e of r.edges) {
    const a = typeof e.label == "string" ? e.label.trim() : e.label, d = s(e);
    !a || o.has(d) || typeof e.width != "number" || (o.add(d), t.push({
      id: d,
      width: e.width,
      height: e.height ?? 0
    }));
  }
  for (const e of r.nodes) e.isGroup && e.labelBBox && t.push({
    id: l(e),
    width: e.labelBBox.width,
    height: e.labelBBox.height
  });
  t.length !== 0 && p({
    metadata: {
      captureVersion: c,
      capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
      capturedFrom: h()
    },
    nodes: t
  }, i);
}
n(f, "captureNodeSizes");
export {
  f as captureNodeSizes
};
