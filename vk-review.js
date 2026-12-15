function vkTrackSnapshot(tracks) {
  if (!Array.isArray(tracks) || tracks.length < 1 || tracks.length > 200) return null;
  const seen = new Set(), result = [];
  for (const track of tracks) {
    const id = String(track?.id ?? ''), artist = track?.artist, title = track?.title;
    if (!/^\d{1,20}$/.test(id) || seen.has(id) || typeof artist !== 'string' || typeof title !== 'string' ||
      !artist.trim() || !title.trim() || artist.length > 256 || title.length > 256) return null;
    seen.add(id);
    result.push({id, artist, title});
  }
  return result;
}

function vkManualDiff(previous, current) {
  const prior = vkTrackSnapshot(previous), desired = vkTrackSnapshot(current);
  if (!prior || !desired) return null;
  const before = new Set(prior.map(t => t.id)), after = new Set(desired.map(t => t.id));
  const commonBefore = prior.filter(t => after.has(t.id)).map(t => t.id);
  const commonAfter = desired.filter(t => before.has(t.id)).map(t => t.id);
  return {
    add: desired.filter(t => !before.has(t.id)),
    remove: prior.filter(t => !after.has(t.id)),
    reorder: commonAfter.some((id, i) => commonBefore[i] !== id),
    ordered: desired
  };
}
