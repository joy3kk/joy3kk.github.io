const downloads = new WeakMap();
const notices = new WeakMap();
const preparationSchedules = new WeakMap();

function status(video, text) {
  let note = notices.get(video);
  if (!note) {
    note = document.createElement('p');
    note.className = 'media-status';
    note.setAttribute('role', 'status');
    video.after(note);
    notices.set(video, note);
  }
  note.textContent = text;
  note.hidden = !text;
}

function metadata(video) {
  return new Promise((resolve, reject) => {
    const clean = () => { video.removeEventListener('loadedmetadata', loaded); video.removeEventListener('error', failed); };
    const loaded = () => { clean(); resolve(); };
    const failed = () => { clean(); reject(new Error('Unable to load video metadata.')); };
    video.addEventListener('loadedmetadata', loaded, {once:true});
    video.addEventListener('error', failed, {once:true});
  });
}

// Some hosts stream MP4s without a seekable range. A local Blob restores native seeking.
export function prepareVideo(video) {
  if (downloads.has(video)) return downloads.get(video);
  const source = video.currentSrc || video.querySelector('source').src;
  const pending = (async () => {
    status(video, 'Loading video…');
    video.setAttribute('aria-busy', 'true');
    let url;
    try {
      const response = await fetch(source);
      if (!response.ok) throw new Error('Unable to download video.');
      const blob = await response.blob();
      const time = video.currentTime, playing = !video.paused;
      url = URL.createObjectURL(blob);
      const ready = metadata(video);
      video.src = url; video.load();
      await ready;
      video.currentTime = time;
      video.dataset.mediaReady = 'true';
      status(video, '');
      if (playing) await video.play().catch(() => {});
    } catch (error) {
      if (url) { URL.revokeObjectURL(url); video.src = source; video.load(); }
      downloads.delete(video);
      status(video, 'Unable to prepare video navigation. Please try again.');
      throw error;
    } finally { video.setAttribute('aria-busy', 'false'); }
  })();
  downloads.set(video, pending);
  return pending;
}

function needsPreparation(video) {
  return video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0 &&
    !video.currentSrc.startsWith('blob:') &&
    (!video.seekable.length || video.seekable.end(video.seekable.length - 1) < video.duration - .25);
}

function schedulePreparation(video) {
  if (preparationSchedules.has(video) || downloads.has(video) || !needsPreparation(video)) return;
  const prepare = () => {
    preparationSchedules.delete(video);
    if (needsPreparation(video)) prepareVideo(video).catch(() => {});
  };
  if (typeof requestIdleCallback === 'function') {
    const id = requestIdleCallback(prepare, {timeout: 1200});
    preparationSchedules.set(video, {kind: 'idle', id});
  } else {
    const id = setTimeout(prepare, 250);
    preparationSchedules.set(video, {kind: 'timeout', id});
  }
}

function ensureTranscript(video) {
  if (typeof video.getAttribute !== 'function' || typeof video.after !== 'function' || typeof document === 'undefined' || typeof document.createElement !== 'function') return;
  if (video.dataset.accessibleDescription === 'true' || video.nextElementSibling?.classList.contains('video-transcript')) return;
  const description = video.getAttribute('aria-label') || 'Video content.';
  const details = document.createElement('details');
  details.className = 'video-transcript';
  const summary = document.createElement('summary');
  summary.textContent = 'Read video description';
  const paragraph = document.createElement('p');
  paragraph.textContent = description;
  paragraph.id = `video-description-${Math.random().toString(36).slice(2)}`;
  if (typeof details.append !== 'function') return;
  details.append(summary, paragraph);
  video.after(details);
  video.setAttribute('aria-describedby', paragraph.id);
  video.dataset.accessibleDescription = 'true';
}

export function watchVideo(video) {
  ensureTranscript(video);
  const check = () => {
    if (needsPreparation(video)) video.dataset.mediaNeedsPreparation = 'true';
  };
  video.addEventListener('loadeddata', check);
  video.addEventListener('play', () => {
    check();
    if (video.dataset.mediaNeedsPreparation === 'true') schedulePreparation(video);
  });
  video.addEventListener('seeking', () => {
    check();
    if (video.dataset.mediaNeedsPreparation === 'true') prepareVideo(video).catch(() => {});
  });
  check();
}

export async function seekVideo(video, time) {
  if (!video.readyState) { const ready = metadata(video); video.load(); await ready; }
  if (downloads.has(video)) await downloads.get(video);
  else if (!video.seekable.length || video.seekable.end(video.seekable.length - 1) < time) await prepareVideo(video);
  video.currentTime = Math.max(0, Math.min(time, video.duration));
  video.focus();
}
