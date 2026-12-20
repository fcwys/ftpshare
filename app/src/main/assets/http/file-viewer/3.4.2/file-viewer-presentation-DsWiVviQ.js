import { D as a } from "./file-viewer-word-D95NKsky.js";
const s = a.find((e) => e.id === "office-presentation-binary"), f = a.find((e) => e.id === "office-presentation");
if (!s || !f)
  throw new Error("@file-viewer/renderer-presentation could not locate the core presentation renderer definitions.");
const o = s, d = f, l = (e, r, i, t) => import("./ppt-CHhDL6LJ.js").then(({ default: n }) => n(e, r, i, t)), p = (e, r, i, t) => import("./pptx-CX_QSYAO.js").then((n) => n.a).then(({ default: n }) => n(e, r, i, t)), h = {
  id: "file-viewer-renderer-presentation",
  label: "Flyfish File Viewer presentation renderer",
  definitions: [o, d],
  handlers: [
    {
      rendererId: o.id,
      handler: l
    },
    {
      rendererId: d.id,
      handler: p
    }
  ]
};
export {
  h as p
};
