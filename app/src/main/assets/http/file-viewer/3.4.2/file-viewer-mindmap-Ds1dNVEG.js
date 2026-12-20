import { D as t } from "./file-viewer-word-D95NKsky.js";
const r = t.find((e) => e.id === "mindmap");
if (!r)
  throw new Error("@file-viewer/renderer-mindmap could not locate the core mind map renderer definition.");
const i = r, a = (e, n, d, m) => import("./xmind-ufrJ8Wz8.js").then(({ default: o }) => o(e, n, d, m)), p = {
  id: "file-viewer-renderer-mindmap",
  label: "Flyfish File Viewer mind map renderer",
  definitions: [i],
  handlers: [{
    rendererId: i.id,
    handler: a
  }]
};
export {
  p as m
};
