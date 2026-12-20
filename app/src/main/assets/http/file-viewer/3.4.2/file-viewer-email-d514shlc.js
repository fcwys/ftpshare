import { D as a } from "./file-viewer-word-D95NKsky.js";
const n = a.find((e) => e.id === "email");
if (!n)
  throw new Error("@file-viewer/renderer-email could not locate the shared email format definition.");
const r = n, o = (e, l, d, t) => import("./email-Cx-gkvw4.js").then((i) => i.e).then(({ default: i }) => i(e, l, d, t)), f = {
  id: "file-viewer-renderer-email",
  label: "Flyfish File Viewer email renderer",
  definitions: [r],
  handlers: [{
    rendererId: r.id,
    handler: o
  }]
};
export {
  f as e
};
