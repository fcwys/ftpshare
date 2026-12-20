import { D as o, r as f } from "./file-viewer-word-D95NKsky.js";
const d = o.find((e) => e.id === "pdf");
if (!d)
  throw new Error("@file-viewer/renderer-pdf could not locate the core PDF renderer definition.");
const n = {
  ...d,
  sourceAccess: "stream-preferred"
};
let l = null;
const a = () => l, s = (e, r, p, i) => f(e, r, "pdf", i, () => import("./pdf-DbJxXa31.js").then(({ default: t }) => t(e, r, i))), F = {
  id: "file-viewer-renderer-pdf",
  label: "Flyfish File Viewer PDF renderer",
  definitions: [n],
  handlers: [{
    rendererId: n.id,
    handler: s
  }]
};
export {
  a as g,
  F as p
};
