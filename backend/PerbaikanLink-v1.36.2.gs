/**
 * PERBAIKAN v1.36.2 (18 Des 2026)
 * Fungsi syncPublicationLinks_ dipanggil di saveBrief_ dan syncBriefRelationsSimpleFast_
 * (Kode.gs) tetapi tidak pernah ada sejak deploy 6 Sep 2026, sehingga link publikasi
 * (Instagram/TikTok/dll.) gagal tersimpan ke sheet CONTENT_LINKS.
 * Perilaku: setiap link dicocokkan per ID lalu per URL; link baru ditambah, link lama
 * diperbarui, dan link milik brief yang tidak lagi dikirim dari form diarsipkan.
 */
function syncPublicationLinks_(briefId, links, user) {
  briefId = String(briefId || '');
  user = user || {};
  if (!briefId || !Array.isArray(links)) return {created: 0, updated: 0, archived: 0, total: 0};
  var current = getAll_('CONTENT_LINKS').filter(function (x) { return String(x.brief_id) === briefId; });
  var now = new Date().toISOString();
  var seen = {};
  var created = 0, updated = 0, archived = 0;
  links.forEach(function (input) {
    input = input || {};
    var url = String(input.url || '').trim();
    if (!url) return;
    var platform = String(input.platform || detectPlatform_(url) || '');
    var old = null;
    if (input.id) old = current.filter(function (x) { return String(x.id) === String(input.id); })[0] || null;
    if (!old) old = current.filter(function (x) { return String(x.url || '').trim() === url; })[0] || null;
    if (old && seen[String(old.id)]) return;
    var rec = Object.assign({}, old || {}, {
      id: old ? old.id : makeId_('LNK'),
      brief_id: briefId,
      platform: platform,
      account_label: String(input.account_label || (old && old.account_label) || ''),
      url: url,
      content_id: String(input.content_id || (old && old.content_id) || extractContentId_(url, platform) || ''),
      content_type: String(input.content_type || (old && old.content_type) || ''),
      status: 'active',
      created_by: old ? old.created_by : String(user.nama || ''),
      created_by_id: old ? old.created_by_id : String(user.id || ''),
      created_at: old ? old.created_at : now,
      updated_at: now,
      archived: false
    });
    var info = old ? findRecord_('CONTENT_LINKS', old.id) : null;
    if (info) { updateRecordAt_('CONTENT_LINKS', info.row, rec); updated++; }
    else { appendRecord_('CONTENT_LINKS', rec); created++; }
    seen[String(rec.id)] = true;
  });
  current.forEach(function (x) {
    if (seen[String(x.id)] || isArchived_(x)) return;
    var info = findRecord_('CONTENT_LINKS', x.id);
    if (!info) return;
    x.archived = true;
    x.updated_at = now;
    updateRecordAt_('CONTENT_LINKS', info.row, x);
    archived++;
  });
  invalidateSheetCache_('CONTENT_LINKS');
  return {created: created, updated: updated, archived: archived, total: Object.keys(seen).length};
}
