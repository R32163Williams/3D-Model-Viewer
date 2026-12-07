# 3D Model Viewer

A browser-based viewer for CAD and mesh files. Drop in a file and you can rotate it, hide or isolate parts, explode the assembly, cut a section and measure. Nothing to install.

**Supported formats:** STEP (.step, .stp), IGES (.iges, .igs), BREP, GLB / glTF, STL, OBJ

**Privacy:** files are opened in the visitor's own browser. Nothing is uploaded to a server.

## Features

- Parts tree with show/hide checkboxes and expandable subassemblies
- Click to select a part, shift-click to select a sub-part, double-click to zoom to it
- Isolate, hide selected, zoom to, recolor
- Explode slider (stacks coaxial parts along their shared axis)
- Section cut on X / Y / Z with flip
- Two-point measure in mm and inches, plus the overall size and the selected part's size
- Wireframe, edge lines, X-ray (fade everything except the selection), auto-rotate
- Iso / front / top / side views
- Normal or fine mesh detail for STEP and IGES
- Keyboard: `F` fit · `H` hide selected · `I` isolate · `A` show all · `Esc` clear

## Running it

It's a static site, so any web server works. It has to be served over http(s), not opened as a local `file://` page, because the STEP reader runs in a Web Worker.

**GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root. The site then appears at `https://<user>.github.io/<repo>/`.

**Locally:**

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| File | Purpose |
|---|---|
| `index.html` | The viewer (UI + three.js scene) |
| `occt-worker.js` | Web Worker that reads STEP / IGES / BREP |
| `occt-import-js.js`, `occt-import-js.wasm` | OpenCascade compiled to WebAssembly ([occt-import-js](https://github.com/kovacsv/occt-import-js) 0.0.23) |
| `OpenCascade-LICENSE.txt`, `occt-import-js-LICENSE.txt` | Licenses for the bundled libraries |

three.js 0.160.0 is loaded from the jsDelivr CDN.

## Limitations

- GLB files that use Draco compression aren't supported. Export them uncompressed.
- glTF files that reference separate .bin or texture files won't load. Use a single .glb instead.
- Part names come from the file itself, and some CAD exports use generic or timestamp names.
- Very large assemblies can take a while to read the first time.

## Third-party licenses

- [occt-import-js](https://github.com/kovacsv/occt-import-js) and [Open CASCADE Technology](https://dev.opencascade.org/) are licensed under the GNU LGPL 2.1. They're included unmodified, and their license texts are in `OpenCascade-LICENSE.txt` and `occt-import-js-LICENSE.txt`.
- [three.js](https://threejs.org/) is MIT licensed.
