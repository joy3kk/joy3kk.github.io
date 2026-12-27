const browserEnvironment = typeof document !== 'undefined' && typeof location !== 'undefined';
const rootPrefix = browserEnvironment && location.pathname.includes('/projects/') ? '../' : '';

function loadStyles() {
  if (document.querySelector('link[data-site-optimization]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `${rootPrefix}site-optimization.css?v=20261227-p0`;
  link.dataset.siteOptimization = 'true';
  document.head.append(link);
}

function ensureTopTarget() {
  if (document.body && !document.body.id) document.body.id = 'top';
}

function addCvEntry() {
  const nav = document.querySelector('.site-nav nav');
  if (!nav || nav.querySelector('[data-cv-entry]')) return;
  const link = document.createElement('a');
  link.href = `${rootPrefix}cv.pdf?v=20261227-p0`;
  link.textContent = 'CV';
  link.dataset.cvEntry = 'true';
  link.setAttribute('aria-label', 'Open Lin Zhuona CV');
  nav.insertBefore(link, nav.querySelector('.nav-contact') || null);

  const footerLinks = document.querySelector('.site-footer-links');
  if (footerLinks && !footerLinks.querySelector('[data-footer-cv]')) {
    const footerLink = link.cloneNode(true);
    footerLink.dataset.footerCv = 'true';
    footerLinks.insertBefore(footerLink, footerLinks.querySelector('a[href^="mailto:"]') || null);
  }
}

function markCurrentNavigation() {
  const path = location.pathname.replace(/\\/g, '/');
  document.querySelectorAll('.site-nav nav a').forEach(link => {
    const href = link.getAttribute('href') || '';
    const target = href.split('?')[0].split('#')[0];
    if (!target || target.startsWith('mailto:') || target.endsWith('cv.pdf')) return;
    const isArchive = target.endsWith('all-works.html') && (path.endsWith('all-works.html') || path.includes('/projects/'));
    const isHome = (target.endsWith('index.html') || target === '') && (path.endsWith('/') || path.endsWith('/index.html'));
    if (isArchive || isHome) link.setAttribute('aria-current', 'page');
  });
}

function upsertMeta(attribute, name, content) {
  if (!content) return;
  let node = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute(attribute, name);
    document.head.append(node);
  }
  node.content = content;
}

function addSearchMetadata() {
  const canonical = new URL(location.href);
  canonical.search = '';
  canonical.hash = '';
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.append(link);
  }
  link.href = canonical.href;

  const title = document.title.trim();
  const description = document.head.querySelector('meta[name="description"]')?.content?.trim()
    || document.querySelector('main h1')?.textContent?.trim()
    || 'Lin Zhuona portfolio';
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonical.href);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'Lin Zhuona Portfolio');
  upsertMeta('property', 'og:locale', 'en_GB');
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  const image = new URL(`${rootPrefix}assets/mon-archive-cover.webp`, document.baseURI);
  upsertMeta('property', 'og:image', image.href);
  upsertMeta('name', 'twitter:image', image.href);
}

function normalizeInteractionSemantics() {
  document.querySelectorAll('button').forEach(button => {
    if (!button.type) button.type = 'button';
  });
  document.querySelectorAll('img').forEach(image => {
    if (!image.hasAttribute('decoding')) image.decoding = 'async';
  });
  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
    rel.add('noopener');
    rel.add('noreferrer');
    link.setAttribute('rel', [...rel].join(' '));
  });
  document.querySelectorAll('video').forEach(video => {
    if (!video.hasAttribute('preload')) video.preload = 'metadata';
  });
}

function addFocusSection() {
  if (!document.body.classList.contains('home') || document.querySelector('.portfolio-focus')) return;
  const works = document.querySelector('#works');
  if (!works) return;
  const section = document.createElement('section');
  section.className = 'portfolio-focus section-pad';
  section.id = 'focus';
  section.innerHTML = `
    <div class="portfolio-focus-heading">
      <div>
        <span class="eyebrow">THE WORKING FOCUS</span>
        <h2>Technical art for <em>real-time worlds.</em></h2>
      </div>
      <p>I build playable experiences where shaders, tools, systems and visual feedback work together. The projects below show the parts of that practice that are most useful to a production team.</p>
    </div>
    <div class="portfolio-focus-grid">
      <a class="portfolio-focus-card" href="lastember.html?v=20261227-p0">
        <span>01 / GAMEPLAY SYSTEMS</span><strong>Last Ember</strong><small>Enemy architecture, QTEs, destructible obstacles and combat feedback.</small><b aria-hidden="true">↗</b>
      </a>
      <a class="portfolio-focus-card" href="painting.html?v=20261227-p0">
        <span>02 / RENDERING</span><strong>Oh No My Painting</strong><small>Stylized rendering, brush interaction and measured performance work.</small><b aria-hidden="true">↗</b>
      </a>
      <a class="portfolio-focus-card" href="spikeball.html?v=20261227-p0">
        <span>03 / SHADERS &amp; TOOLS</span><strong>SpikeBall</strong><small>Water, lighting, character effects and reusable real-time controls.</small><b aria-hidden="true">↗</b>
      </a>
      <a class="portfolio-focus-card" href="pigescape.html?v=20261227-p0">
        <span>04 / INTEGRATION</span><strong>Pig Escape</strong><small>Multiplayer gameplay, AI, UI and performance-aware integration.</small><b aria-hidden="true">↗</b>
      </a>
    </div>`;
  works.before(section);
}

function updateHomeCopy() {
  if (!document.body.classList.contains('home')) return;
  const caption = document.querySelector('.nav-caption');
  if (caption && /GAMES|REAL-TIME VISUALS|INTERACTION/.test(caption.textContent)) {
    caption.textContent = 'UNITY TECHNICAL ART · REAL-TIME RENDERING · SHADERS · TOOLS';
  }
  const kicker = document.querySelector('.hero-title .eyebrow');
  if (kicker && /CREATIVE EXPLORATIONS/.test(kicker.textContent)) kicker.textContent = 'LIN ZHUONA / UNITY TECHNICAL ART';
  const copy = document.querySelector('.hero-copy');
  if (copy && /Turning ideas into experiences/.test(copy.textContent)) {
    copy.innerHTML = 'Building real-time worlds with shaders, tools<br>and playable systems.';
  }
  document.title = 'Lin Zhuona — Unity Technical Artist';
}

if (browserEnvironment) {
  loadStyles();
  ensureTopTarget();
  addCvEntry();
  markCurrentNavigation();
  addFocusSection();
  updateHomeCopy();
  addSearchMetadata();
  normalizeInteractionSemantics();
}
