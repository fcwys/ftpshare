import { D as f } from "./file-viewer-word-D95NKsky.js";
const i = f.find((e) => e.id === "ofd");
if (!i)
  throw new Error("@file-viewer/renderer-ofd could not locate the core OFD renderer definition.");
const r = i, t = (e, d, l, n) => import("./ofd-BEckQZCi.js").then(({ default: o }) => o(e, d, n)), D = {
  id: "file-viewer-renderer-ofd",
  label: "Flyfish File Viewer OFD renderer",
  definitions: [r],
  handlers: [{
    rendererId: r.id,
    handler: t
  }]
};
export {
  D as o
};
