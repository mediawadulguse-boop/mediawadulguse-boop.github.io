/**
 * PERBAIKAN v1.36.3 (19 Des 2026)
 * Versi lama simpleCrudPackedV1280_ di Kode.gs membungkus SEMUA error dengan pesan
 * "Payload CRUD terkompresi tidak valid.", termasuk error sungguhan dari proses simpan
 * (sesi berakhir, link publikasi wajib, data bentrok, server sibuk, dll.). Akibatnya
 * aplikasi tidak bisa membedakan error: perubahan dibatalkan dengan pesan yang salah dan
 * tidak dicoba ulang. File ini dimuat setelah Kode.gs, sehingga definisi di bawah
 * menggantikan versi lama. Sekarang hanya kegagalan membuka paket yang memakai pesan itu;
 * error lain diteruskan apa adanya.
 */
function simpleCrudPackedV1280_(payload, token) {
  var packed = String(payload && payload.packed || '').trim();
  if (!packed) throw new Error('Payload CRUD terkompresi kosong.');
  if (packed.length > 6500) throw new Error('Payload CRUD terkompresi terlalu besar.');
  var request;
  try {
    while (packed.length % 4) packed += '=';
    var bytes = Utilities.base64DecodeWebSafe(packed);
    var text = Utilities.ungzip(Utilities.newBlob(bytes, 'application/gzip')).getDataAsString('UTF-8');
    request = JSON.parse(text || '{}');
  } catch (e) {
    throw new Error('Payload CRUD terkompresi tidak valid.');
  }
  return simpleCrudFast_(request, token);
}
