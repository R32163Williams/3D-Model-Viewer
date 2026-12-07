// Reads STEP / IGES / BREP files in the browser with OpenCascade (occt-import-js).
// Nothing leaves the viewer's computer: the file arrives here as bytes and goes back as meshes.
importScripts('occt-import-js.js');
let occtReady = null;
function engine() {
  if (!occtReady) occtReady = occtimportjs({ locateFile: p => p });
  return occtReady;
}
onmessage = async (ev) => {
  const { id, format, buffer, fine } = ev.data;
  try {
    postMessage({ id, stage: 'engine' });
    const occt = await engine();
    postMessage({ id, stage: 'reading' });
    const params = {
      linearUnit: 'millimeter',
      linearDeflectionType: 'bounding_box_ratio',
      linearDeflection: fine ? 0.0003 : 0.001,
      angularDeflection: fine ? 0.25 : 0.5
    };
    const r = occt.ReadFile(format, new Uint8Array(buffer), params);
    if (!r || !r.success) { postMessage({ id, error: 'The file could not be read as ' + format.toUpperCase() + '.' }); return; }
    const transfer = [];
    const meshes = r.meshes.map(m => {
      const pos = new Float32Array(m.attributes.position.array);
      const nor = m.attributes.normal ? new Float32Array(m.attributes.normal.array) : null;
      const idx = new Uint32Array(m.index.array);
      transfer.push(pos.buffer, idx.buffer); if (nor) transfer.push(nor.buffer);
      return { name: m.name || '', color: m.color || null, pos, nor, idx };
    });
    const strip = n => ({ name: n.name || '', meshes: n.meshes || [], children: (n.children || []).map(strip) });
    postMessage({ id, root: strip(r.root), meshes }, transfer);
  } catch (e) {
    postMessage({ id, error: String(e && e.message || e) });
  }
};
