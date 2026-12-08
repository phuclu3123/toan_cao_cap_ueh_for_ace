// Track/module commands are exposed by the current YouTube player but are not
// stable, documented IFrame API methods. Detect support and never break playback.
export function readYouTubeCaptionTracks(player) {
  try {
    const tracks = player?.getOption?.('captions', 'tracklist');
    return Array.isArray(tracks) ? tracks.filter(track => typeof track.languageCode === 'string') : [];
  } catch { return []; }
}

export function applyYouTubeCaptions(player, enabled, language = 'auto') {
  if (!player) return false;
  try {
    const loaded = (player.getOptions?.() || []).includes('captions');
    if (!enabled) {
      if (loaded) {
        player.setOption?.('captions', 'track', {});
        player.unloadModule?.('captions');
      }
      return true;
    }
    if (!loaded) {
      if (typeof player.loadModule !== 'function') return false;
      player.loadModule('captions');
      return true; // onApiChange selects the track once the module has loaded.
    }
    const tracks = readYouTubeCaptionTracks(player);
    const preferred = language === 'auto'
      ? tracks.find(track => track.isDefault) || tracks[0]
      : tracks.find(track => track.languageCode === language);
    player.setOption?.('captions', 'track', preferred || { languageCode: language === 'auto' ? 'vi' : language });
    return typeof player.setOption === 'function';
  } catch { return false; }
}

export function captionTrackLabel(track) {
  let label = typeof track.displayName === 'string' ? track.displayName : track.languageName;
  if (!label) {
    try { label = new Intl.DisplayNames(['vi'], { type: 'language' }).of(track.languageCode); }
    catch { label = track.languageCode; }
  }
  return `${label}${track.kind === 'asr' ? ' (tự động)' : ''}`;
}
