// Rasterize only the existing hero title; the DOM keeps its text and semantics.
export function createHeroTypography(host, ratio = Math.min(devicePixelRatio, 2)) {
  return drawHeroTypography(host, document.createElement('canvas'), ratio);
}

export function drawHeroTypography(host, canvas, ratio = Math.min(devicePixelRatio, 2)) {
  const title = host.closest('.hero')?.querySelector('.hero-title');
  const origin = host.getBoundingClientRect(), width = host.clientWidth, height = host.clientHeight;
  ratio = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  const ctx = canvas.getContext('2d');
  if (!ctx || !title || !width || !height) return canvas;
  ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  ctx.textBaseline = 'alphabetic';
  const nativeSpacing = 'letterSpacing' in ctx;
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT), range = document.createRange();
  let node;
  while ((node = walker.nextNode())) {
    const style = getComputedStyle(node.parentElement);
    if (style.display === 'none' || style.visibility !== 'visible') continue;
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = style.color;
    ctx.fontKerning = style.fontKerning;
    if (nativeSpacing) ctx.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
    const metrics = ctx.measureText('Mg'), size = parseFloat(style.fontSize);
    const ascent = metrics.fontBoundingBoxAscent ?? size * .8;
    const descent = metrics.fontBoundingBoxDescent ?? size * .2;
    const baseline = rect => rect.top - origin.top + (rect.height - ascent - descent) / 2 + ascent;
    let line = '', first = null;
    const flush = () => {
      if (first && line) ctx.fillText(line, first.left - origin.left, baseline(first));
      line = ''; first = null;
    };
    // Range positions retain the browser's line breaks, inline styles and spacing.
    for (let offset = 0; offset < node.length;) {
      const character = String.fromCodePoint(node.data.codePointAt(offset)), end = offset + character.length;
      range.setStart(node, offset); range.setEnd(node, end);
      const rect = range.getBoundingClientRect();
      offset = end;
      if (!rect.width || !rect.height) continue;
      if (first && (Math.abs(rect.top - first.top) > .5 || Math.abs(rect.height - first.height) > .5)) flush();
      if (nativeSpacing) {
        first ??= rect;
        line += character;
      } else {
        ctx.fillText(character, rect.left - origin.left, baseline(rect));
      }
    }
    flush();
  }
  range.detach();
  return canvas;
}
