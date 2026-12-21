/* build 128: Basis/KTX2 transcode worker. The 4K concrete pack
   transcodes off the main thread so streaming a texture never
   hitches gameplay; the game falls back to main-thread transcode
   if workers are unavailable. Buffers are transferred, not copied. */
importScripts('tex-basis-transcoder.js');
var mod = null;
self.onmessage = function (e) {
  var d = e.data;
  if (d.type === 'init') {
    mod = { wasmBinary: d.wasm, onRuntimeInitialized: function () {
      try { mod.initializeBasis(); } catch (err) {}
      self.postMessage({ type: 'ready' });
    } };
    try { BASIS(mod); }
    catch (err) {
      self.postMessage({ type: 'error', id: 0,
        error: String(err && err.message || err) });
    }
    return;
  }
  if (d.type !== 'transcode') return;
  var ktx = null;
  try {
    if (!mod || !mod.KTX2File) throw new Error('basis-not-ready');
    ktx = new mod.KTX2File(new Uint8Array(d.buf));
    if (!ktx.isValid() || !ktx.isETC1S()) throw new Error('ktx2-invalid');
    var w = ktx.getWidth(), h = ktx.getHeight(), levels = ktx.getLevels();
    if (!((w === 2048 || w === 1024) && w === h))
      throw new Error('ktx2-size-' + w + 'x' + h);
    if (!ktx.startTranscoding()) throw new Error('transcode-start');
    /* build 155: files ship only the used mips (2048 diffuse/
       normal, 1024 roughness), so startMip is 0 and the pack
       downloads 5.7MB instead of 26MB of 4096 chains whose top
       mips were always discarded. GPU output is identical. */
    var startMip = Math.min(levels - 1, Math.max(0, d.startMip | 0));
    var mips = [], gpu = 0, transfer = [];
    for (var mip = startMip; mip < levels; mip++) {
      var size = ktx.getImageTranscodedSizeInBytes(mip, 0, 0, d.fmt);
      var dst = new Uint8Array(size);
      if (!ktx.transcodeImage(dst, mip, 0, 0, d.fmt, 0, -1, -1))
        throw new Error('transcode-mip' + mip);
      mips.push({ data: dst, width: Math.max(1, w >> mip),
        height: Math.max(1, h >> mip) });
      transfer.push(dst.buffer);
      gpu += size;
    }
    ktx.close(); ktx.delete(); ktx = null;
    self.postMessage({ type: 'done', id: d.id, mips: mips, gpu: gpu,
      w: Math.max(1, w >> startMip), h: Math.max(1, h >> startMip) },
      transfer);
  } catch (err) {
    if (ktx) { try { ktx.close(); ktx.delete(); } catch (_e) {} }
    self.postMessage({ type: 'error', id: d.id,
      error: String(err && err.message || err) });
  }
};
