(() => {
  if (typeof document === 'undefined') return;

  const ROOT = location.pathname.includes('/projects/') ? '../' : '';
  const LANGUAGE_KEY = 'lin-zhuona-language';
  const SETTINGS_KEY = 'lin-zhuona-portfolio-settings';
  const currentLanguage = () => document.documentElement.dataset.language || localStorage.getItem(LANGUAGE_KEY) || 'en';

  const copy = {
    en: {
      roleLine: 'Technical Artist · Unity / Unreal · Shaders · Tools · Gameplay',
      snapshotTitle: 'A quick read.', snapshotIntro: 'The role, tools and evidence behind this project.',
      type: 'Project type', role: 'My role', tools: 'Tools', outcome: 'Evidence',
      projectRoleFallback: 'Visual direction, technical integration and iterative testing.',
      projectOutcomeFallback: 'Images, video and documented project material.',
      mediaCount: n => `${n} media items`,
      process: 'Behind the work', processRole: 'Contribution', processEvidence: 'Evidence', processNext: 'Next question',
      processEvidenceText: 'The page keeps the project media, source notes and supporting documentation together.',
      processNextText: 'Use the sections below to inspect the decisions, implementation and result.',
      contactKicker: 'NEXT CONVERSATION', contactTitle: 'Keep curiosity moving.',
      contactBody: 'Open to conversations around technical art, real-time visuals, tools and gameplay systems.',
      contactStatus: 'Open to project conversations', email: 'Email me', resume: 'Download CV', github: 'Visit GitHub', copyEmail: 'Copy email', copied: 'Copied',
      settings: 'Viewing settings', quality: 'Rendering quality', auto: 'Automatic', standard: 'Standard', low: 'Lightweight', high: 'High', motion: 'Reduce motion', sound: 'Sound preference', soundOff: 'Sound stays off until you enable it', mobile: 'Mobile performance mode',
      allProjects: 'All projects', selectedProjects: 'Selected work', skills: { all: 'All skills', technical: 'Technical Art', shaders: 'Shaders', tools: 'Tools', gameplay: 'Gameplay', environment: 'Environment', ui: 'UI' },
      localNav: 'On this page', overview: 'Overview', roleNav: 'Role', processNav: 'Process', technical: 'Technical details', result: 'Result',
      featuredRole: { seasons: 'Technical art direction · Visual review', painting: 'Rendering direction · Shader integration', spike: 'Scene integration · Effect tuning', ember: 'Enemy systems · QTE · Combat feedback' },
      featuredTools: { seasons: 'Unreal Engine · Blueprints · Materials', painting: 'Unity · C# · ShaderLab', spike: 'Unity · URP · Shaders', ember: 'Unity · Gameplay · Visual feedback' },
      featuredOutcome: { seasons: 'Surface feedback across four seasons', painting: 'Measured rendering and brush interaction', spike: 'Reusable real-time effects inside a level', ember: 'A readable combat event chain' }
    },
    zh: {
      roleLine: '技术美术 · Unity / Unreal · 着色器 · 工具 · 游戏玩法', snapshotTitle: '项目速览', snapshotIntro: '先看项目背景、职责、工具和成果，再阅读完整正文。', type: '项目类型', role: '我的职责', tools: '使用工具', outcome: '项目成果', projectRoleFallback: '视觉方向、技术整合与迭代测试。', projectOutcomeFallback: '图片、视频与项目记录。', mediaCount: n => `${n} 项媒体内容`, process: '制作过程', processRole: '个人贡献', processEvidence: '项目成果', processNext: '下一步问题', processEvidenceText: '页面汇总项目媒体、来源说明和相关记录。', processNextText: '继续阅读下方章节，了解设计决定、实现过程和最终成果。', contactKicker: '联系合作', contactTitle: '一起把想法做出来。', contactBody: '欢迎交流技术美术、实时视觉、工具和玩法系统项目。', contactStatus: '欢迎项目合作', email: '发送邮件', resume: '下载简历', github: '访问 GitHub', copyEmail: '复制邮箱', copied: '已复制', settings: '浏览设置', quality: '渲染质量', auto: '自动', standard: '标准', low: '轻量', high: '高', motion: '减少动态效果', sound: '声音偏好', soundOff: '声音保持关闭，直到你主动开启', mobile: '移动端性能模式', allProjects: '全部项目', selectedProjects: '精选作品', skills: { all: '全部方向', technical: '技术美术', shaders: '着色器', tools: '工具', gameplay: '玩法系统', environment: '环境', ui: '界面' }, localNav: '本页导航', overview: '概览', roleNav: '职责', processNav: '制作过程', technical: '技术细节', result: '成果', featuredRole: { seasons: '技术美术方向 · 视觉评审', painting: '渲染方向 · 着色器整合', spike: '场景整合 · 效果调试', ember: '敌人系统 · QTE · 战斗反馈' }, featuredTools: { seasons: 'Unreal Engine · Blueprint · 材质', painting: 'Unity · C# · ShaderLab', spike: 'Unity · URP · 着色器', ember: 'Unity · 玩法系统 · 视觉反馈' }, featuredOutcome: { seasons: '四种季节中的表面反馈', painting: '可测量的渲染表现与笔触互动', spike: '关卡内可复用的实时效果', ember: '清晰可读的战斗事件链' } },
    de: {
      roleLine: 'Technical Artist · Unity / Unreal · Shader · Tools · Gameplay', snapshotTitle: 'Schnell gelesen.', snapshotIntro: 'Rolle, Werkzeuge und Nachweise dieses Projekts auf einen Blick.', type: 'Projektart', role: 'Meine Rolle', tools: 'Werkzeuge', outcome: 'Nachweis', projectRoleFallback: 'Visuelle Leitung, technische Integration und iterative Tests.', projectOutcomeFallback: 'Bilder, Video und dokumentiertes Projektmaterial.', mediaCount: n => `${n} Medieninhalte`, process: 'Hinter der Arbeit', processRole: 'Beitrag', processEvidence: 'Nachweis', processNext: 'Nächste Frage', processEvidenceText: 'Medien, Quellen und ergänzende Dokumentation bleiben auf dieser Seite zusammen.', processNextText: 'Die folgenden Abschnitte zeigen Entscheidungen, Umsetzung und Ergebnis.', contactKicker: 'NÄCHSTES GESPRÄCH', contactTitle: 'Neugier in Bewegung halten.', contactBody: 'Offen für Gespräche über Technical Art, Echtzeitgrafik, Tools und Gameplay-Systeme.', contactStatus: 'Offen für Projektgespräche', email: 'E-Mail senden', resume: 'CV herunterladen', github: 'GitHub besuchen', copyEmail: 'E-Mail kopieren', copied: 'Kopiert', settings: 'Anzeigeeinstellungen', quality: 'Renderqualität', auto: 'Automatisch', standard: 'Standard', low: 'Leicht', high: 'Hoch', motion: 'Bewegung reduzieren', sound: 'Toneinstellung', soundOff: 'Ton bleibt deaktiviert, bis du ihn aktivierst', mobile: 'Mobile Leistungsoption', allProjects: 'Alle Projekte', selectedProjects: 'Ausgewählte Arbeiten', skills: { all: 'Alle Bereiche', technical: 'Technical Art', shaders: 'Shader', tools: 'Tools', gameplay: 'Gameplay', environment: 'Umgebung', ui: 'UI' }, localNav: 'Auf dieser Seite', overview: 'Überblick', roleNav: 'Rolle', processNav: 'Prozess', technical: 'Technische Details', result: 'Ergebnis', featuredRole: { seasons: 'Technical-Art-Leitung · Visuelle Prüfung', painting: 'Rendering-Leitung · Shader-Integration', spike: 'Szenen-Integration · Effektabstimmung', ember: 'Gegnersysteme · QTE · Kampf-Feedback' }, featuredTools: { seasons: 'Unreal Engine · Blueprints · Materialien', painting: 'Unity · C# · ShaderLab', spike: 'Unity · URP · Shader', ember: 'Unity · Gameplay · Visuelles Feedback' }, featuredOutcome: { seasons: 'Oberflächen-Feedback über vier Jahreszeiten', painting: 'Messbares Rendering und Pinselinteraktion', spike: 'Wiederverwendbare Echtzeiteffekte in einem Level', ember: 'Eine gut lesbare Kampfkette' } },
    fr: {
      roleLine: 'Technical Artist · Unity / Unreal · Shaders · Outils · Gameplay', snapshotTitle: 'À lire en un coup d’œil.', snapshotIntro: 'Le rôle, les outils et les éléments qui documentent ce projet.', type: 'Type de projet', role: 'Mon rôle', tools: 'Outils', outcome: 'Preuves', projectRoleFallback: 'Direction visuelle, intégration technique et tests itératifs.', projectOutcomeFallback: 'Images, vidéo et éléments documentés du projet.', mediaCount: n => `${n} éléments média`, process: 'Dans les coulisses', processRole: 'Contribution', processEvidence: 'Preuves', processNext: 'Question suivante', processEvidenceText: 'Les médias, sources et documents associés restent réunis sur cette page.', processNextText: 'Les sections suivantes présentent les choix, la mise en œuvre et le résultat.', contactKicker: 'PROCHAINE CONVERSATION', contactTitle: 'Faire avancer la curiosité.', contactBody: 'Ouvert aux échanges autour de la direction technique, du temps réel, des outils et du gameplay.', contactStatus: 'Ouvert aux échanges de projet', email: 'M’écrire', resume: 'Télécharger le CV', github: 'Voir GitHub', copyEmail: 'Copier l’adresse', copied: 'Copié', settings: 'Réglages d’affichage', quality: 'Qualité du rendu', auto: 'Automatique', standard: 'Standard', low: 'Léger', high: 'Élevé', motion: 'Réduire les mouvements', sound: 'Préférence audio', soundOff: 'Le son reste désactivé jusqu’à votre activation', mobile: 'Mode performance mobile', allProjects: 'Tous les projets', selectedProjects: 'Travaux sélectionnés', skills: { all: 'Tous les domaines', technical: 'Technical Art', shaders: 'Shaders', tools: 'Outils', gameplay: 'Gameplay', environment: 'Environnement', ui: 'UI' }, localNav: 'Sur cette page', overview: 'Aperçu', roleNav: 'Rôle', processNav: 'Processus', technical: 'Détails techniques', result: 'Résultat', featuredRole: { seasons: 'Direction technique · Revue visuelle', painting: 'Direction du rendu · Intégration shader', spike: 'Intégration de scène · Réglage des effets', ember: 'Systèmes ennemis · QTE · Feedback de combat' }, featuredTools: { seasons: 'Unreal Engine · Blueprints · Matériaux', painting: 'Unity · C# · ShaderLab', spike: 'Unity · URP · Shaders', ember: 'Unity · Gameplay · Feedback visuel' }, featuredOutcome: { seasons: 'Réponses de surface sur quatre saisons', painting: 'Rendu mesuré et interaction au pinceau', spike: 'Effets temps réel réutilisables dans un niveau', ember: 'Une chaîne d’événements de combat lisible' } }
  };

  const t = key => {
    const language = currentLanguage();
    const value = copy[language]?.[key] ?? copy.en[key] ?? key;
    return typeof value === 'function' ? value : value;
  };
  const localeValue = (key, ...args) => {
    const value = copy[currentLanguage()]?.[key] ?? copy.en[key] ?? key;
    return typeof value === 'function' ? value(...args) : value;
  };
  const setText = (node, value) => { if (node) node.textContent = value; };
  const addStyle = () => {
    if (document.querySelector('link[data-portfolio-upgrades]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${ROOT}portfolio-upgrades.css?v=20261231-p0`;
    link.dataset.portfolioUpgrades = 'true';
    document.head.append(link);
  };

  function setDefaultLanguage() {
    try {
      const requested = new URLSearchParams(location.search).get('lang');
      if (requested && copy[requested]) {
        localStorage.setItem(LANGUAGE_KEY, requested);
        const select = document.querySelector('[data-language-select]');
        if (select && select.value !== requested) {
          select.value = requested;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return;
      }
      if (localStorage.getItem(LANGUAGE_KEY)) return;
      localStorage.setItem(LANGUAGE_KEY, 'en');
      const select = document.querySelector('[data-language-select]');
      if (select && select.value !== 'en') {
        select.value = 'en';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    } catch {}
  }

  function addHeroRole() {
    if (!document.body.classList.contains('home')) return;
    const copyNode = document.querySelector('.hero-copy');
    if (!copyNode || document.querySelector('.hero-role-line')) return;
    const line = document.createElement('p');
    line.className = 'hero-role-line';
    line.dataset.upgradeText = 'roleLine';
    copyNode.insertAdjacentElement('afterend', line);
    setText(line, t('roleLine'));
  }

  const featuredMap = {
    'work-feature-seasons': 'seasons',
    'work-feature-painting': 'painting',
    'work-feature-spike': 'spike',
    'work-feature-ember': 'ember'
  };

  function addFeaturedMetadata() {
    if (!document.body.classList.contains('home')) return;
    Object.entries(featuredMap).forEach(([className, key]) => {
      const card = document.querySelector(`.${className}`);
      const info = card?.querySelector('.work-info');
      if (!info || info.querySelector('.work-meta-grid')) return;
      const grid = document.createElement('div');
      grid.className = 'work-meta-grid';
      [['role', 'featuredRole'], ['tools', 'featuredTools'], ['outcome', 'featuredOutcome']].forEach(([label, group]) => {
        const item = document.createElement('div');
        item.className = 'work-meta-item';
        const title = document.createElement('span');
        title.dataset.upgradeText = label;
        const value = document.createElement('strong');
        value.dataset.upgradeFeatured = `${group}.${key}`;
        const labelText = label === 'role' ? 'role' : label;
        title.textContent = t(labelText);
        value.textContent = copy[currentLanguage()]?.[group]?.[key] || copy.en[group][key];
        item.append(title, value);
        grid.append(item);
      });
      info.append(grid);
    });
  }

  function textOf(selector) {
    const node = document.querySelector(selector);
    return node?.textContent.replace(/\s+/g, ' ').trim() || '';
  }

  function firstMeaningful(selectors) {
    for (const selector of selectors) {
      const value = textOf(selector);
      if (value) return value;
    }
    return '';
  }

  function extractProjectInfo() {
    const type = firstMeaningful(['.project-quick-facts div:first-child strong', '.brief-facts div:first-child strong', '.opening-kicker', '.project-topline span:last-child', '.facts dd']);
    const role = firstMeaningful(['.project-role', '.opening-info dd', '.case-context .large-copy', '.project-lead', '.brief-copy > p', '.contribution-copy > p', '.opening-info p']);
    const toolLabel = [...document.querySelectorAll('dt, .project-quick-facts span, .brief-facts span')].find(node => /tool|made with/i.test(node.textContent || ''));
    const toolsFromLabel = toolLabel?.parentElement?.querySelector('dd, strong')?.textContent?.replace(/\s+/g, ' ').trim() || '';
    const knownTools = ['Unity', 'Unreal Engine', 'Vuforia', 'OpenGL', 'C++', 'Houdini', 'Maya', 'Blender', 'Adobe Animate', 'Android', 'ShaderLab'];
    const toolsFromBody = knownTools.filter(tool => document.body.textContent.includes(tool));
    const tools = toolsFromLabel || [...new Set(toolsFromBody)].join(' · ');
    const paragraphs = [...document.querySelectorAll('main p')].map(node => node.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const outcome = paragraphs.find(value => value.length > 45 && value !== role) || localeValue('projectOutcomeFallback');
    const mediaCount = document.querySelectorAll('main img, main video').length;
    const shorten = value => value.length > 190 ? `${value.slice(0, 187).trim()}…` : value;
    return {
      type: type || localeValue('projectRoleFallback'),
      role: shorten(role || localeValue('projectRoleFallback')),
      tools: tools || 'Unity · Unreal Engine · Real-time tools',
      outcome: shorten(outcome || localeValue('projectOutcomeFallback')),
      mediaCount
    };
  }

  function detailPage() {
    return document.body.classList.contains('case-page') || document.body.classList.contains('seasons-page') || document.body.classList.contains('project-entry');
  }

  function ensureSectionIds() {
    const main = document.querySelector('main');
    if (!main) return [];
    if (document.body.classList.contains('project-entry')) {
      const story = main.querySelector('.project-story');
      const media = story?.querySelector('.project-media-column');
      const notes = main.querySelector('.project-notes');
      const next = main.querySelector('.project-next');
      if (story && !story.id) story.id = 'overview';
      if (media && !media.id) media.id = 'technical';
      if (notes && !notes.id) notes.id = 'role';
      if (next && !next.id) next.id = 'result';
    }
    const sections = [...main.querySelectorAll('section[id], .project-story[id], .project-notes[id], .project-next[id]')];
    return sections.filter(node => !['portfolio-snapshot', 'portfolio-process'].includes(node.id));
  }

  function addLocalNavigation() {
    if (!detailPage()) return;
    const main = document.querySelector('main');
    if (!main || main.querySelector('.case-chapters, .portfolio-local-nav')) return;
    const sections = [...new Set([...ensureSectionIds(), ...main.querySelectorAll('#technical, #portfolio-process')])].slice(0, 6);
    if (!sections.length) return;
    const nav = document.createElement('nav');
    nav.className = 'portfolio-local-nav';
    nav.setAttribute('aria-label', localeValue('localNav'));
    const labelForId = { overview: 'overview', role: 'roleNav', 'portfolio-process': 'processNav', technical: 'technical', result: 'result' };
    sections.forEach((section, index) => {
      const link = document.createElement('a');
      link.href = `#${section.id}`;
      link.textContent = localeValue(labelForId[section.id] || (index === 0 ? 'overview' : 'technical'));
      link.dataset.upgradeNavIndex = String(index);
      nav.append(link);
    });
    const anchor = main.querySelector('.project-opening, .case-art-hero, .film-hero, .project-brief');
    if (anchor) anchor.insertAdjacentElement('afterend', nav);
    else main.prepend(nav);
  }

  function addProjectSnapshot() {
    if (!detailPage() || document.querySelector('.portfolio-snapshot')) return;
    const main = document.querySelector('main');
    if (!main) return;
    const section = document.createElement('section');
    section.className = 'portfolio-snapshot';
    section.id = 'portfolio-snapshot';
    section.innerHTML = `<div class="portfolio-snapshot-head"><div><span class="eyebrow" data-upgrade-text="snapshotTitle"></span><h2 data-upgrade-text="snapshotTitle"></h2></div><p data-upgrade-text="snapshotIntro"></p></div><div class="portfolio-snapshot-grid"><div class="portfolio-snapshot-card"><span class="portfolio-snapshot-label" data-upgrade-text="type"></span><strong class="portfolio-snapshot-value" data-snapshot-value="type"></strong></div><div class="portfolio-snapshot-card"><span class="portfolio-snapshot-label" data-upgrade-text="role"></span><strong class="portfolio-snapshot-value" data-snapshot-value="role"></strong></div><div class="portfolio-snapshot-card"><span class="portfolio-snapshot-label" data-upgrade-text="tools"></span><strong class="portfolio-snapshot-value" data-snapshot-value="tools"></strong></div><div class="portfolio-snapshot-card"><span class="portfolio-snapshot-label" data-upgrade-text="outcome"></span><strong class="portfolio-snapshot-value" data-snapshot-value="outcome"></strong></div></div></section>`;
    const anchor = main.querySelector('.case-chapters, .portfolio-local-nav, .project-story, .case-context, .project-brief');
    if (anchor) anchor.insertAdjacentElement('afterend', section);
    else main.prepend(section);
    renderProjectSnapshot();
  }

  function renderProjectSnapshot() {
    const section = document.querySelector('.portfolio-snapshot');
    if (!section) return;
    section.querySelectorAll('[data-upgrade-text]').forEach(node => setText(node, t(node.dataset.upgradeText)));
    const info = extractProjectInfo();
    ['type', 'role', 'tools', 'outcome'].forEach(key => setText(section.querySelector(`[data-snapshot-value="${key}"]`), info[key]));
  }

  function addProcessDrawer() {
    if (!detailPage() || document.querySelector('.portfolio-process-drawer')) return;
    const info = extractProjectInfo();
    const details = document.createElement('details');
    details.className = 'portfolio-process-drawer';
    details.id = 'portfolio-process';
    details.innerHTML = `<summary><span data-upgrade-text="process"></span><span aria-hidden="true">↘</span></summary><div class="portfolio-process-body"><div><span class="portfolio-process-label" data-upgrade-text="processRole"></span><p data-process-role></p></div><div><span class="portfolio-process-label" data-upgrade-text="processEvidence"></span><p data-upgrade-text="processEvidenceText"></p></div><div><span class="portfolio-process-label" data-upgrade-text="processNext"></span><p data-upgrade-text="processNextText"></p></div></div>`;
    const snapshot = document.querySelector('.portfolio-snapshot');
    if (snapshot) snapshot.insertAdjacentElement('afterend', details);
    else document.querySelector('main')?.prepend(details);
    details.querySelectorAll('[data-upgrade-text]').forEach(node => setText(node, t(node.dataset.upgradeText)));
    setText(details.querySelector('[data-process-role]'), info.role);
    const localNav = document.querySelector('.portfolio-local-nav');
    if (localNav && !localNav.querySelector('a[href="#portfolio-process"]')) {
      const link = document.createElement('a');
      link.href = '#portfolio-process';
      link.textContent = localeValue('processNav');
      localNav.insertBefore(link, localNav.querySelector('a[href="#result"]') || null);
    }
  }

  function addContactPanel() {
    if (document.querySelector('.portfolio-contact-panel') || document.body.classList.contains('archive-page')) return;
    const footer = document.querySelector('footer');
    if (!footer) return;
    const section = document.createElement('section');
    section.className = 'portfolio-contact-panel';
    section.id = 'portfolio-contact-panel';
    section.innerHTML = `<div class="portfolio-contact-head"><div><span class="eyebrow" data-upgrade-text="contactKicker"></span><h2 data-upgrade-text="contactTitle"></h2><span class="portfolio-contact-status" data-upgrade-text="contactStatus"></span></div><p data-upgrade-text="contactBody"></p></div><div class="portfolio-contact-actions"><a data-contact-email href="mailto:2036278377@qq.com"></a><a data-contact-cv href="${ROOT}cv.pdf" target="_blank" rel="noopener noreferrer"></a><a data-contact-github href="https://github.com/joy3kk" target="_blank" rel="noopener noreferrer"></a><button type="button" data-copy-email></button><span class="portfolio-copy-status" data-copy-status aria-live="polite"></span></div>`;
    footer.parentNode.insertBefore(section, footer);
    refreshContactPanel();
    section.querySelector('[data-copy-email]').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('2036278377@qq.com'); setText(section.querySelector('[data-copy-status]'), localeValue('copied')); }
      catch { setText(section.querySelector('[data-copy-status]'), '2036278377@qq.com'); }
    });
  }

  function refreshContactPanel() {
    const panel = document.querySelector('.portfolio-contact-panel');
    if (!panel) return;
    panel.querySelectorAll('[data-upgrade-text]').forEach(node => setText(node, t(node.dataset.upgradeText)));
    setText(panel.querySelector('[data-contact-email]'), localeValue('email'));
    setText(panel.querySelector('[data-contact-cv]'), localeValue('resume'));
    setText(panel.querySelector('[data-contact-github]'), localeValue('github'));
    setText(panel.querySelector('[data-copy-email]'), localeValue('copyEmail'));
  }

  const skillMap = {
    p03: ['technical', 'shaders'], p09: ['gameplay', 'technical'], p02: ['gameplay', 'tools'], p12: ['technical', 'shaders', 'tools'],
    'four-seasons': ['technical', 'environment'], 'three-one-four': ['technical', 'environment'], p04: ['gameplay', 'technical'], p01: ['environment'], p05: ['environment'], p13: ['ui'], 'ar-cards': ['ui', 'gameplay'], p06: ['gameplay', 'tools'], p07: ['technical', 'tools'], p08: ['technical', 'shaders'], p10: ['technical'], p11: ['ui'], p14: ['ui'], p15: ['gameplay', 'ui'], p16: ['ui'], 'broken-core': ['technical'], clockmakers: ['technical'], 'laundry-film': ['ui'], 'childrens-animation': ['ui'], 'magic-pills': ['technical'], 'rgb-face': ['technical', 'shaders'], drawing: ['ui'], 'slime-homeward': ['gameplay', 'technical'], 'baby-bounce-quest': ['gameplay'], 'deep-sea-rescue': ['gameplay'], 'one-handed-keyboard': ['technical', 'ui'], 'fps-2024': ['gameplay', 'ui'], 'ggj-2025': ['technical'], 'ar-storybook': ['ui', 'gameplay'], tiangong: ['technical', 'environment']
  };

  function addArchiveFilters() {
    if (!document.body.classList.contains('archive-page')) return;
    const toolbar = document.querySelector('.archive-toolbar');
    const grid = document.querySelector('#project-grid');
    if (!toolbar || !grid || toolbar.querySelector('.archive-skill-toolbar')) return;
    const skillBar = document.createElement('div');
    skillBar.className = 'archive-skill-toolbar';
    skillBar.setAttribute('role', 'group');
    skillBar.setAttribute('aria-label', 'Filter by skill');
    Object.entries({ all: 'all', technical: 'technical', shaders: 'shaders', tools: 'tools', gameplay: 'gameplay', environment: 'environment', ui: 'ui' }).forEach(([value, key], index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.dataset.skillFilter = value; button.setAttribute('aria-pressed', String(index === 0)); button.textContent = copy.en.skills[key];
      skillBar.append(button);
    });
    toolbar.append(skillBar);
    const viewBar = document.createElement('div');
    viewBar.className = 'archive-view-switch';
    viewBar.setAttribute('role', 'group');
    viewBar.innerHTML = `<button type="button" data-archive-view="all" aria-pressed="true"></button><button type="button" data-archive-view="selected" aria-pressed="false"></button>`;
    toolbar.append(viewBar);
    grid.querySelectorAll('.archive-card').forEach(card => {
      const key = card.id || card.dataset.record?.toLowerCase();
      card.dataset.skills = (skillMap[key] || []).join(' ');
      if (['p03', 'p09', 'p02', 'p12', 'four-seasons', 'p01', 'p05'].includes(key)) card.dataset.selected = 'true';
    });
    const renderLabels = () => {
      skillBar.querySelectorAll('[data-skill-filter]').forEach(button => { button.textContent = copy[currentLanguage()]?.skills[button.dataset.skillFilter] || copy.en.skills[button.dataset.skillFilter]; });
      viewBar.querySelector('[data-archive-view="all"]').textContent = localeValue('allProjects');
      viewBar.querySelector('[data-archive-view="selected"]').textContent = localeValue('selectedProjects');
    };
    const sync = () => {
      const selectedSkill = skillBar.querySelector('[aria-pressed="true"]')?.dataset.skillFilter || 'all';
      const selectedView = viewBar.querySelector('[aria-pressed="true"]')?.dataset.archiveView || 'all';
      const activeCategory = toolbar.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter || 'all';
      const query = (toolbar.querySelector('#archive-search')?.value || '').trim().toLowerCase();
      let count = 0;
      grid.querySelectorAll('.archive-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        const show = (activeCategory === 'all' || card.dataset.group === activeCategory) && (selectedSkill === 'all' || card.dataset.skills.split(' ').includes(selectedSkill)) && (selectedView === 'all' || card.dataset.selected === 'true') && (!query || text.includes(query));
        card.hidden = !show; if (show) count++;
      });
      const countNode = document.querySelector('[data-result-count]'); if (countNode) countNode.textContent = String(count).padStart(2, '0');
    };
    skillBar.addEventListener('click', event => { const button = event.target.closest('[data-skill-filter]'); if (!button) return; skillBar.querySelectorAll('[data-skill-filter]').forEach(node => node.setAttribute('aria-pressed', String(node === button))); sync(); updateArchiveUrl(); });
    viewBar.addEventListener('click', event => { const button = event.target.closest('[data-archive-view]'); if (!button) return; viewBar.querySelectorAll('[data-archive-view]').forEach(node => node.setAttribute('aria-pressed', String(node === button))); sync(); updateArchiveUrl(); });
    toolbar.addEventListener('click', event => { if (event.target.closest('[data-filter]')) setTimeout(sync, 0); });
    toolbar.querySelector('#archive-search')?.addEventListener('input', () => { sync(); updateArchiveUrl(); });
    const params = new URLSearchParams(location.search); const initialSkill = params.get('skill'); const initialView = params.get('view'); const initialCategory = params.get('category'); const initialQuery = params.get('q');
    if (initialSkill && skillBar.querySelector(`[data-skill-filter="${initialSkill}"]`)) { skillBar.querySelectorAll('[data-skill-filter]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.skillFilter === initialSkill))); }
    if (initialView === 'selected') { viewBar.querySelectorAll('[data-archive-view]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.archiveView === 'selected'))); }
    if (initialCategory && toolbar.querySelector(`[data-filter="${initialCategory}"]`)) { toolbar.querySelectorAll('[data-filter]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.filter === initialCategory))); }
    if (initialQuery && toolbar.querySelector('#archive-search')) toolbar.querySelector('#archive-search').value = initialQuery;
    function updateArchiveUrl() { const url = new URL(location.href); const skill = skillBar.querySelector('[aria-pressed="true"]')?.dataset.skillFilter; const view = viewBar.querySelector('[aria-pressed="true"]')?.dataset.archiveView; const category = toolbar.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter; const query = toolbar.querySelector('#archive-search')?.value.trim(); skill && skill !== 'all' ? url.searchParams.set('skill', skill) : url.searchParams.delete('skill'); view === 'selected' ? url.searchParams.set('view', view) : url.searchParams.delete('view'); category && category !== 'all' ? url.searchParams.set('category', category) : url.searchParams.delete('category'); query ? url.searchParams.set('q', query) : url.searchParams.delete('q'); history.replaceState(null, '', url); }
    renderLabels(); sync();
    window.addEventListener('portfolio-language-change', renderLabels);
    window.addEventListener('portfolio-language-change', sync);
  }

  function addSettingsPanel() {
    if (document.querySelector('.portfolio-settings-trigger')) return;
    const trigger = document.createElement('button');
    trigger.className = 'portfolio-settings-trigger'; trigger.type = 'button'; trigger.setAttribute('aria-label', 'Viewing settings'); trigger.setAttribute('aria-expanded', 'false'); trigger.textContent = '⚙';
    const panel = document.createElement('section');
    panel.className = 'portfolio-settings-panel'; panel.hidden = true; panel.setAttribute('aria-label', 'Viewing settings');
    panel.innerHTML = `<h2 data-upgrade-text="settings"></h2><label><span data-upgrade-text="quality"></span><select data-setting-quality><option value="auto" data-upgrade-text="auto"></option><option value="standard" data-upgrade-text="standard"></option><option value="low" data-upgrade-text="low"></option><option value="high" data-upgrade-text="high"></option></select></label><label class="portfolio-setting-check"><input type="checkbox" data-setting-motion><span data-upgrade-text="motion"></span></label><label class="portfolio-setting-check"><input type="checkbox" checked disabled><span data-upgrade-text="soundOff"></span></label><label class="portfolio-setting-check"><input type="checkbox" data-setting-mobile><span data-upgrade-text="mobile"></span></label>`;
    document.body.append(trigger, panel);
    const saved = (() => { try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch { return {}; } })();
    const quality = panel.querySelector('[data-setting-quality]'); const motion = panel.querySelector('[data-setting-motion]'); const mobile = panel.querySelector('[data-setting-mobile]');
    quality.value = saved.quality || 'auto'; motion.checked = Boolean(saved.motion); mobile.checked = Boolean(saved.mobile);
    const save = () => { const state = { quality: quality.value, motion: motion.checked, mobile: mobile.checked }; try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state)); } catch {} document.documentElement.dataset.performanceMode = quality.value; document.documentElement.dataset.motionMode = motion.checked ? 'reduced' : ''; window.dispatchEvent(new CustomEvent('portfolio-quality-setting', { detail: state })); };
    trigger.addEventListener('click', () => { panel.hidden = !panel.hidden; trigger.setAttribute('aria-expanded', String(!panel.hidden)); });
    quality.addEventListener('change', save); motion.addEventListener('change', save); mobile.addEventListener('change', save);
    panel.querySelectorAll('[data-upgrade-text]').forEach(node => setText(node, t(node.dataset.upgradeText)));
    save();
    window.addEventListener('portfolio-language-change', () => { panel.querySelectorAll('[data-upgrade-text]').forEach(node => setText(node, t(node.dataset.upgradeText))); trigger.setAttribute('aria-label', localeValue('settings')); panel.setAttribute('aria-label', localeValue('settings')); });
  }

  function addHreflang() {
    ['en', 'zh', 'de', 'fr'].forEach(language => {
      const selector = `link[rel="alternate"][hreflang="${language}"]`;
      if (document.head.querySelector(selector)) return;
      const url = new URL(location.href); url.search = ''; url.hash = ''; url.searchParams.set('lang', language);
      const link = document.createElement('link'); link.rel = 'alternate'; link.hreflang = language; link.href = url.href; document.head.append(link);
    });
    if (!document.head.querySelector('link[rel="alternate"][hreflang="x-default"]')) { const url = new URL(location.href); url.search = ''; url.hash = ''; url.searchParams.set('lang', 'en'); const link = document.createElement('link'); link.rel = 'alternate'; link.hreflang = 'x-default'; link.href = url.href; document.head.append(link); }
  }

  function applyLocalizedNodes() {
    document.querySelectorAll('[data-upgrade-text]').forEach(node => setText(node, t(node.dataset.upgradeText)));
    document.querySelectorAll('[data-upgrade-featured]').forEach(node => { const [group, key] = node.dataset.upgradeFeatured.split('.'); node.textContent = copy[currentLanguage()]?.[group]?.[key] || copy.en[group][key]; });
    refreshContactPanel(); renderProjectSnapshot();
    const process = document.querySelector('.portfolio-process-drawer'); if (process) setText(process.querySelector('[data-process-role]'), extractProjectInfo().role);
  }

  function init() {
    addStyle();
    setDefaultLanguage();
    addHeroRole(); addFeaturedMetadata(); addArchiveFilters();
    if (detailPage()) { ensureSectionIds(); addLocalNavigation(); addProjectSnapshot(); addProcessDrawer(); }
    addContactPanel(); addSettingsPanel(); addHreflang(); applyLocalizedNodes();
    window.addEventListener('portfolio-language-change', applyLocalizedNodes);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
