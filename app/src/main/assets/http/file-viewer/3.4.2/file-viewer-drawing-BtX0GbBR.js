import { D as w } from "./file-viewer-word-D95NKsky.js";
let l = !1;
const s = () => l, i = w.find((e) => e.id === "drawing");
if (!i)
  throw new Error("@file-viewer/renderer-drawing could not locate the core drawing renderer definition.");
const r = i, t = (e, n, d, a) => import("./drawing-X9RHdo5F.js").then(({ default: o }) => o(e, n, d, a)), c = {
  id: "file-viewer-renderer-drawing",
  label: "Flyfish File Viewer drawing renderer",
  definitions: [r],
  handlers: [{
    rendererId: r.id,
    handler: t
  }]
};
export {
  c as d,
  s as i
};
