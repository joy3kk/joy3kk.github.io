(() => {
  const languages = {
    en: 'English',
    zh: '中文',
    de: 'Deutsch',
    fr: 'Français'
  };

  const dictionary = {
    'Lin Zhuona — Unity Technical Artist': { zh: 'Lin Zhuona — Unity 技术美术', de: 'Lin Zhuona — Unity Technical Artist', fr: 'Lin Zhuona — Artiste technique Unity' },
    'Language': { zh: '语言', de: 'Sprache', fr: 'Langue' },
    'Skip to projects': { zh: '跳到作品', de: 'Zu den Projekten', fr: 'Aller aux projets' },
    'Skip to content': { zh: '跳到内容', de: 'Zum Inhalt', fr: 'Aller au contenu' },
    'Main navigation': { zh: '主导航', de: 'Hauptnavigation', fr: 'Navigation principale' },
    'All projects': { zh: '全部作品', de: 'Alle Projekte', fr: 'Tous les projets' },
    'About': { zh: '关于', de: 'Über mich', fr: 'À propos' },
    'Contact': { zh: '联系', de: 'Kontakt', fr: 'Contact' },
    'Open Lin Zhuona CV': { zh: '打开 Lin Zhuona 简历', de: 'Lebenslauf von Lin Zhuona öffnen', fr: 'Ouvrir le CV de Lin Zhuona' },
    'Explore selected work': { zh: '浏览精选作品', de: 'Ausgewählte Arbeiten ansehen', fr: 'Découvrir les œuvres choisies' },
    'Pause motion': { zh: '暂停动态', de: 'Bewegung pausieren', fr: 'Mettre le mouvement en pause' },
    'Resume motion': { zh: '恢复动态', de: 'Bewegung fortsetzen', fr: 'Reprendre le mouvement' },
    'Move to stir · Click to change material': { zh: '移动以搅动 · 点击切换材质', de: 'Bewegen zum Verformen · Klicken für Materialwechsel', fr: 'Bougez pour agiter · Cliquez pour changer de matière' },
    'A SPACE FOR CURIOUS IDEAS': { zh: '为好奇想法留下空间', de: 'EIN RAUM FÜR NEUGIERIGE IDEEN', fr: 'UN ESPACE POUR LES IDÉES CURIEUSES' },
    'SELECTED WORK / 2024—2026': { zh: '精选作品 / 2024—2026', de: 'AUSGEWÄHLTE ARBEITEN / 2024—2026', fr: 'ŒUVRES CHOISIES / 2024—2026' },
    'TOUCH THE UNEXPECTED': { zh: '触碰意料之外', de: 'DAS UNERWARTETE BERÜHREN', fr: 'TOUCHER L’INATTENDU' },
    'Ideas in motion. Worlds in the making.': { zh: '想法在流动，世界在成形。', de: 'Ideen in Bewegung. Welten im Werden.', fr: 'Des idées en mouvement. Des mondes en création.' },
    'About my practice': { zh: '了解我的实践', de: 'Über meine Praxis', fr: 'À propos de ma pratique' },
    'Selected': { zh: '精选', de: 'Ausgewählte', fr: 'Œuvres' },
    'works.': { zh: '作品。', de: 'Arbeiten.', fr: 'choisies.' },
    'View all 34 projects': { zh: '查看全部 34 个项目', de: 'Alle 34 Projekte ansehen', fr: 'Voir les 34 projets' },
    'FULL WORK ARCHIVE': { zh: '完整作品档案', de: 'VOLLSTÄNDIGES WERKARCHIV', fr: 'ARCHIVES COMPLÈTES' },
    'All projects and studies.': { zh: '全部项目与研究。', de: 'Alle Projekte und Studien.', fr: 'Tous les projets et travaux.' },
    'Browse games, real-time visuals, environments, animation, interfaces and information design.': { zh: '浏览游戏、实时视觉、环境、动画、界面与信息设计。', de: 'Spiele, Echtzeitgrafik, Umgebungen, Animation, Interfaces und Informationsdesign.', fr: 'Explorez jeux, visuels temps réel, environnements, animation, interfaces et design d’information.' },
    'Open the full archive': { zh: '打开完整档案', de: 'Das vollständige Archiv öffnen', fr: 'Ouvrir les archives complètes' },
    'Four-project NTU selection': { zh: 'NTU 四项目精选', de: 'NTU-Auswahl mit vier Projekten', fr: 'Sélection NTU de quatre projets' },
    'BEHIND THE WORK': { zh: '作品背后', de: 'HINTER DER ARBEIT', fr: 'DERRIÈRE LES ŒUVRES' },
    'Stay curious. Keep making.': { zh: '保持好奇，持续创作。', de: 'Neugierig bleiben. Weiter machen.', fr: 'Rester curieux. Continuer à créer.' },
    'Visit my GitHub': { zh: '访问我的 GitHub', de: 'Mein GitHub besuchen', fr: 'Visiter mon GitHub' },
    'NEXT CONVERSATION': { zh: '下一次交流', de: 'NÄCHSTES GESPRÄCH', fr: 'PROCHAINE CONVERSATION' },
    'Keep curiosity': { zh: '让好奇心', de: 'Neugier', fr: 'Faire avancer la' },
    'moving.': { zh: '继续前进。', de: 'weiterbewegt.', fr: 'curiosité.' },
    'Get in touch': { zh: '联系我', de: 'Kontakt aufnehmen', fr: 'Prendre contact' },
    'Back to top': { zh: '回到顶部', de: 'Nach oben', fr: 'Retour en haut' },
    'EXPLORE MORE / OTHER PROJECTS': { zh: '探索更多 / 其他项目', de: 'MEHR ENTDECKEN / WEITERE PROJEKTE', fr: 'EXPLORER PLUS / AUTRES PROJETS' },
    'View Four Seasons Observatory case study': { zh: '查看四时观测站案例', de: 'Fallstudie Four Seasons Observatory ansehen', fr: 'Voir l’étude de cas Four Seasons Observatory' },
    'View Oh No My Painting case study': { zh: '查看 Oh No My Painting 案例', de: 'Fallstudie Oh No My Painting ansehen', fr: 'Voir l’étude de cas Oh No My Painting' },
    'View SpikeBall case study': { zh: '查看 SpikeBall 案例', de: 'Fallstudie SpikeBall ansehen', fr: 'Voir l’étude de cas SpikeBall' },
    'View Last Ember case study': { zh: '查看 Last Ember 案例', de: 'Fallstudie Last Ember ansehen', fr: 'Voir l’étude de cas Last Ember' },
    'View Cold Bay case study': { zh: '查看 Cold Bay 案例', de: 'Fallstudie Cold Bay ansehen', fr: 'Voir l’étude de cas Cold Bay' },
    'View Traditional Chinese Study Room modeling case study': { zh: '查看传统中式书房建模案例', de: 'Fallstudie zum traditionellen chinesischen Arbeitszimmer ansehen', fr: 'Voir l’étude de modélisation du bureau chinois traditionnel' },
    'View A Stranger in the Forest': { zh: '查看《森林里的陌生人》', de: 'A Stranger in the Forest ansehen', fr: 'Voir A Stranger in the Forest' },
    'View Erlang: The Broken Decree': { zh: '查看《凌霄破令》', de: 'Erlang: The Broken Decree ansehen', fr: 'Voir Erlang: The Broken Decree' },
    'All work': { zh: '全部', de: 'Alle Arbeiten', fr: 'Tout' },
    'Games': { zh: '游戏', de: 'Spiele', fr: 'Jeux' },
    'Real-time visuals': { zh: '实时视觉', de: 'Echtzeitgrafik', fr: 'Visuels temps réel' },
    'Spaces & 3D': { zh: '空间与三维', de: 'Räume & 3D', fr: 'Espaces & 3D' },
    'Film & animation': { zh: '影像与动画', de: 'Film & Animation', fr: 'Film & animation' },
    'Interfaces': { zh: '界面', de: 'Interfaces', fr: 'Interfaces' },
    'Drawing': { zh: '绘画', de: 'Zeichnung', fr: 'Dessin' },
    'Filter projects': { zh: '筛选项目', de: 'Projekte filtern', fr: 'Filtrer les projets' },
    'PROJECTS & STUDIES': { zh: '项目与研究', de: 'PROJEKTE & STUDIEN', fr: 'PROJETS & ÉTUDES' },
    'CASE STUDY': { zh: '案例', de: 'FALLSTUDIE', fr: 'ÉTUDE DE CAS' },
    'PROJECT': { zh: '项目', de: 'PROJEKT', fr: 'PROJET' },
    'Explore the case': { zh: '查看案例', de: 'Fallstudie ansehen', fr: 'Voir l’étude de cas' },
    'Watch & explore': { zh: '观看与探索', de: 'Ansehen & erkunden', fr: 'Regarder & explorer' },
    'View project': { zh: '查看项目', de: 'Projekt ansehen', fr: 'Voir le projet' },
    'A closer': { zh: '近距离', de: 'Ein genauerer', fr: 'Un regard plus' },
    'look.': { zh: '看看。', de: 'Blick.', fr: 'proche.' },
    'SELECT AN IMAGE': { zh: '选择图片', de: 'BILD AUSWÄHLEN', fr: 'SÉLECTIONNER UNE IMAGE' },
    'ABOUT THE WORK': { zh: '关于作品', de: 'ÜBER DIE ARBEIT', fr: 'À PROPOS DE L’ŒUVRE' },
    'My contribution.': { zh: '我的贡献。', de: 'Mein Beitrag.', fr: 'Ma contribution.' },
    'Source notes': { zh: '来源说明', de: 'Quellenhinweise', fr: 'Notes sur les sources' },
    'More projects': { zh: '更多项目', de: 'Weitere Projekte', fr: 'Plus de projets' },
    'KEEP EXPLORING': { zh: '继续探索', de: 'WEITER ENTDECKEN', fr: 'CONTINUER À EXPLORER' },
    'Back to all': { zh: '返回全部', de: 'Zurück zu allen', fr: 'Retour à tous les' },
    'projects.': { zh: '项目。', de: 'Projekten.', fr: 'projets.' },
    'Original project material': { zh: '原始项目素材', de: 'Originales Projektmaterial', fr: 'Matériel original du projet' },
    'SELECT TO ENLARGE': { zh: '点击放大', de: 'ZUM VERGRÖSSERN AUSWÄHLEN', fr: 'CLIQUER POUR AGRANDIR' },
    'Open the video': { zh: '打开视频', de: 'Video öffnen', fr: 'Ouvrir la vidéo' },
    'Project context': { zh: '项目背景', de: 'Projektkontext', fr: 'Contexte du projet' },
    'Original project videos': { zh: '原始项目视频', de: 'Originale Projektvideos', fr: 'Vidéos originales du projet' },
    'Close image preview': { zh: '关闭图片预览', de: 'Bildvorschau schließen', fr: 'Fermer l’aperçu de l’image' },
    'Interactive procedurally generated continuous triangular twisted surface. Move to stir; click or press Space to change material.': { zh: '可交互的程序化连续三角扭转曲面。移动以搅动，点击或按空格切换材质。', de: 'Interaktive prozedural erzeugte, kontinuierlich verdrehte Dreiecksfläche. Bewegen zum Verformen, klicken oder Leertaste für den Materialwechsel.', fr: 'Surface triangulaire torsadée continue, générée de manière procédurale. Bougez pour l’agiter, cliquez ou appuyez sur Espace pour changer de matière.' },
    'MAKING NOTES': { zh: '制作笔记', de: 'MAKING NOTES', fr: 'NOTES DE FABRICATION' },
    'Start with an observation.': { zh: '从观察开始。', de: 'Mit einer Beobachtung beginnen.', fr: 'Commencer par une observation.' },
    'Then make the image respond.': { zh: '再让画面回应。', de: 'Dann das Bild reagieren lassen.', fr: 'Puis faire réagir l’image.' },
    'Small notes from the way I build technical-art work. I look for the moment a system becomes something a player can feel.': { zh: '这是我制作技术美术作品时留下的小笔记。我关注系统变成玩家可以感受到的体验的那个瞬间。', de: 'Kleine Notizen aus meiner Arbeit an Technical-Art-Projekten. Ich suche den Moment, in dem ein System spürbar wird.', fr: 'Quelques notes sur ma manière de créer des travaux d’art technique. Je cherche le moment où un système devient sensible pour le joueur.' },
    '01 / OBSERVE': { zh: '01 / 观察', de: '01 / BEOBACHTEN', fr: '01 / OBSERVER' },
    'Find the feedback first.': { zh: '先找到反馈。', de: 'Zuerst das Feedback finden.', fr: 'Trouver d’abord le retour.' },
    'Four Seasons began with one question. How can grass, water and snow remember the same contact in different ways?': { zh: '四季场景从一个问题开始。草、水和雪如何以不同方式记住同一次触碰？', de: 'Four Seasons begann mit einer Frage. Wie können Gras, Wasser und Schnee denselben Kontakt unterschiedlich speichern?', fr: 'Four Seasons est né d’une question. Comment l’herbe, l’eau et la neige peuvent-elles mémoriser le même contact de façons différentes ?' },
    'Open the surface study': { zh: '打开表面研究', de: 'Oberflächenstudie öffnen', fr: 'Ouvrir l’étude de surface' },
    '02 / TUNE': { zh: '02 / 调整', de: '02 / ABSTIMMEN', fr: '02 / AJUSTER' },
    'Let parameters carry the mood.': { zh: '让参数承载氛围。', de: 'Parameter tragen die Stimmung.', fr: 'Laisser les paramètres porter l’ambiance.' },
    'Weather, waterlines and material response stay readable when the values are treated as visual decisions, not hidden settings.': { zh: '当数值被当作视觉决定，而不是隐藏设置时，天气、水线和材质反馈会更清晰。', de: 'Wetter, Wasserlinien und Materialreaktionen bleiben lesbar, wenn Werte als visuelle Entscheidungen behandelt werden.', fr: 'La météo, les lignes d’eau et les réactions des matériaux restent lisibles quand les valeurs deviennent des choix visuels.' },
    'See the changing atmosphere': { zh: '查看变化中的氛围', de: 'Die wechselnde Atmosphäre ansehen', fr: 'Voir l’atmosphère changeante' },
    '03 / INTEGRATE': { zh: '03 / 整合', de: '03 / INTEGRIEREN', fr: '03 / INTÉGRER' },
    'Keep the tool inside the experience.': { zh: '让工具留在体验里。', de: 'Das Werkzeug in der Erfahrung halten.', fr: 'Garder l’outil dans l’expérience.' },
    'A shader, a control and a performance check matter most when they help the player understand what the world is doing.': { zh: 'Shader、控制项和性能检查，只有在帮助玩家理解世界正在发生什么时才最有价值。', de: 'Shader, Steuerung und Performance-Check sind am wertvollsten, wenn sie verständlich machen, was in der Welt passiert.', fr: 'Un shader, un contrôle et une vérification de performance comptent surtout lorsqu’ils aident le joueur à comprendre le monde.' },
    'Browse the real-time studies': { zh: '浏览实时研究', de: 'Echtzeitstudien ansehen', fr: 'Parcourir les études temps réel' },
    'MAKING NOTE / PARAMETER STUDY': { zh: '制作笔记 / 参数研究', de: 'MAKING NOTE / PARAMETERSTUDIE', fr: 'NOTE DE FABRICATION / ÉTUDE DE PARAMÈTRES' },
    'Tune the surface.': { zh: '调整表面。', de: 'Die Oberfläche abstimmen.', fr: 'Ajuster la surface.' },
    'Keep the response legible.': { zh: '让反馈保持清晰。', de: 'Die Reaktion lesbar halten.', fr: 'Garder la réponse lisible.' },
    'These controls turn the effect language into a small visual study. The scene stays simple so the relationship between a value and a visible response remains clear.': { zh: '这些控制项把效果语言变成一项小型视觉研究。场景保持简单，让数值与可见反馈之间的关系清晰可见。', de: 'Diese Steuerungen machen aus der Effektsprache eine kleine visuelle Studie. Die Szene bleibt einfach, damit der Zusammenhang zwischen Wert und sichtbarer Reaktion klar bleibt.', fr: 'Ces contrôles transforment le langage des effets en une petite étude visuelle. La scène reste simple pour garder le lien entre valeur et réponse visible.' },
    'Waterline': { zh: '水线', de: 'Wasserlinie', fr: 'Ligne d’eau' },
    'Ripple memory': { zh: '涟漪记忆', de: 'Wellengedächtnis', fr: 'Mémoire des ondulations' },
    'Snow trace': { zh: '雪地痕迹', de: 'Schneespur', fr: 'Trace dans la neige' },
    'The same contact source can leave a quick ripple, a soft bend or a lasting trace. I tune the timing and the material together.': { zh: '同一个触点可以留下短暂涟漪、柔软弯折或持久痕迹。我会一起调整时间和材质。', de: 'Dieselbe Kontaktquelle kann eine schnelle Welle, eine weiche Biegung oder eine bleibende Spur hinterlassen. Zeit und Material stimme ich gemeinsam ab.', fr: 'La même source de contact peut laisser une ondulation rapide, une courbure douce ou une trace durable. J’ajuste le temps et le matériau ensemble.' }
  };

  const originals = new WeakMap();
  const originalAttributes = new WeakMap();
  const storageKey = 'lin-zhuona-language';

  const textFor = (key, language) => {
    const entry = dictionary[key];
    return entry?.[language] || key;
  };

  const replaceTextNode = (node, language) => {
    if (!originals.has(node)) originals.set(node, node.nodeValue || '');
    const original = originals.get(node);
    const key = original.replace(/\s+/g, ' ').trim();
    if (!key || !dictionary[key]) return;
    const translated = textFor(key, language);
    const leading = original.match(/^\s*/)?.[0] || '';
    const trailing = original.match(/\s*$/)?.[0] || '';
    node.nodeValue = `${leading}${translated}${trailing}`;
  };

  const translateAttributes = (element, language) => {
    ['aria-label', 'title', 'placeholder'].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (!value) return;
      if (!originalAttributes.has(element)) originalAttributes.set(element, {});
      const saved = originalAttributes.get(element);
      if (!saved[attribute]) saved[attribute] = value;
      const key = saved[attribute].replace(/\s+/g, ' ').trim();
      if (dictionary[key]) element.setAttribute(attribute, textFor(key, language));
    });
  };

  const translatePage = (language) => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.querySelectorAll('body *:not(script):not(style):not(option)').forEach((element) => {
      translateAttributes(element, language);
      element.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) replaceTextNode(node, language);
      });
    });
    const selector = document.querySelector('[data-language-select]');
    if (selector) selector.value = language;
    document.title = textFor('Lin Zhuona — Unity Technical Artist', language) || document.title;
  };

  const addPicker = () => {
    const nav = document.querySelector('.site-nav nav');
    if (!nav || nav.querySelector('[data-language-select]')) return;
    const wrapper = document.createElement('label');
    wrapper.className = 'language-picker';
    wrapper.innerHTML = '<span class="language-picker-label">Language</span><select data-language-select></select>';
    const select = wrapper.querySelector('select');
    Object.entries(languages).forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.append(option);
    });
    select.addEventListener('change', () => {
      const language = select.value;
      localStorage.setItem(storageKey, language);
      translatePage(language);
    });
    nav.append(wrapper);
  };

  const init = () => {
    addPicker();
    const stored = localStorage.getItem(storageKey);
    const browser = (navigator.language || '').toLowerCase();
    const preferred = stored || (browser.startsWith('zh') ? 'zh' : browser.startsWith('de') ? 'de' : browser.startsWith('fr') ? 'fr' : 'en');
    translatePage(languages[preferred] ? preferred : 'en');
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
