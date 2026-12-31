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
    'Skip to projects': { zh: '跳到作品区', de: 'Zu den Projekten', fr: 'Aller aux projets' },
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
    'A SPACE FOR CURIOUS IDEAS': { zh: '为好奇的想法留出空间', de: 'EIN RAUM FÜR NEUGIERIGE IDEEN', fr: 'UN ESPACE POUR LES IDÉES CURIEUSES' },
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
    'NEXT CONVERSATION': { zh: '联系合作', de: 'NÄCHSTES GESPRÄCH', fr: 'PROCHAINE CONVERSATION' },
    'Keep curiosity': { zh: '让好奇继续', de: 'Neugier', fr: 'Faire avancer la' },
    'moving.': { zh: '发生。', de: 'weiterbewegt.', fr: 'curiosité.' },
    'Get in touch': { zh: '联系我', de: 'Kontakt aufnehmen', fr: 'Prendre contact' },
    'Back to top': { zh: '回到顶部', de: 'Nach oben', fr: 'Retour en haut' },
    'EXPLORE MORE / OTHER PROJECTS': { zh: '探索更多 / 其他项目', de: 'MEHR ENTDECKEN / WEITERE PROJEKTE', fr: 'EXPLORER PLUS / AUTRES PROJETS' },
    'View Four Seasons Observatory case study': { zh: '查看四时观测站案例', de: 'Fallstudie Four Seasons Observatory ansehen', fr: 'Voir l’étude de cas Four Seasons Observatory' },
    'View Oh No My Painting case study': { zh: '查看 Oh No My Painting 案例', de: 'Fallstudie Oh No My Painting ansehen', fr: 'Voir l’étude de cas Oh No My Painting' },
    'View SpikeBall case study': { zh: '查看 SpikeBall 案例', de: 'Fallstudie SpikeBall ansehen', fr: 'Voir l’étude de cas SpikeBall' },
    'View Last Ember case study': { zh: '查看 Last Ember 案例', de: 'Fallstudie Last Ember ansehen', fr: 'Voir l’étude de cas Last Ember' },
    'View Pig Escape case study': { zh: '查看 Pig Escape 案例', de: 'Fallstudie Pig Escape ansehen', fr: 'Voir l’étude de cas Pig Escape' },
    'View Four Seasons Observatory': { zh: '查看四时观测站', de: 'Four Seasons Observatory ansehen', fr: 'Voir Four Seasons Observatory' },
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
    'Search projects': { zh: '搜索项目', de: 'Projekte suchen', fr: 'Rechercher des projets' },
    'Search title, role or category': { zh: '搜索标题、职责或类别', de: 'Titel, Rolle oder Kategorie suchen', fr: 'Rechercher un titre, un rôle ou une catégorie' },
    'Read video description': { zh: '阅读视频说明', de: 'Videobeschreibung lesen', fr: 'Lire la description vidéo' },
    'Page not found': { zh: '页面未找到', de: 'Seite nicht gefunden', fr: 'Page introuvable' },
    'Back to home': { zh: '返回首页', de: 'Zur Startseite', fr: 'Retour à l’accueil' },
    'Browse all projects': { zh: '浏览全部项目', de: 'Alle Projekte ansehen', fr: 'Parcourir tous les projets' },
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
    'Small notes from the way I build technical-art work. I look for the moment a system becomes something a player can feel.': { zh: '这是我制作技术美术作品时的思考记录。我关注系统如何变成玩家能够感受到的体验。', de: 'Kleine Notizen aus meiner Arbeit an Technical-Art-Projekten. Ich suche den Moment, in dem ein System spürbar wird.', fr: 'Quelques notes sur ma manière de créer des travaux d’art technique. Je cherche le moment où un système devient sensible pour le joueur.' },
    '01 / OBSERVE': { zh: '01 / 观察', de: '01 / BEOBACHTEN', fr: '01 / OBSERVER' },
    'Find the feedback first.': { zh: '先找到反馈。', de: 'Zuerst das Feedback finden.', fr: 'Trouver d’abord le retour.' },
    'Four Seasons began with one question. How can grass, water and snow remember the same contact in different ways?': { zh: '四季场景从一个问题开始。草、水和雪如何以不同方式记住同一次触碰？', de: 'Four Seasons begann mit einer Frage. Wie können Gras, Wasser und Schnee denselben Kontakt unterschiedlich speichern?', fr: 'Four Seasons est né d’une question. Comment l’herbe, l’eau et la neige peuvent-elles mémoriser le même contact de façons différentes ?' },
    'See the contact traces': { zh: '查看触点痕迹', de: 'Kontaktspuren ansehen', fr: 'Voir les traces de contact' },
    '02 / TUNE': { zh: '02 / 调整', de: '02 / ABSTIMMEN', fr: '02 / AJUSTER' },
    'Let parameters carry the mood.': { zh: '用参数塑造氛围。', de: 'Parameter tragen die Stimmung.', fr: 'Laisser les paramètres porter l’ambiance.' },
    'Weather, waterlines and material response stay readable when the values are treated as visual decisions, not hidden settings.': { zh: '当数值被当作视觉决定，而不是隐藏设置时，天气、水线和材质反馈会更清晰。', de: 'Wetter, Wasserlinien und Materialreaktionen bleiben lesbar, wenn Werte als visuelle Entscheidungen behandelt werden.', fr: 'La météo, les lignes d’eau et les réactions des matériaux restent lisibles quand les valeurs deviennent des choix visuels.' },
    'See the changing atmosphere': { zh: '查看变化中的氛围', de: 'Die wechselnde Atmosphäre ansehen', fr: 'Voir l’atmosphère changeante' },
    '03 / INTEGRATE': { zh: '03 / 整合', de: '03 / INTEGRIEREN', fr: '03 / INTÉGRER' },
    'Keep the tool inside the experience.': { zh: '让工具服务于体验。', de: 'Das Werkzeug in der Erfahrung halten.', fr: 'Garder l’outil dans l’expérience.' },
    'A shader, a control and a performance check matter most when they help the player understand what the world is doing.': { zh: '着色器、控制项和性能检查，只有在帮助玩家理解世界正在发生什么时才真正有价值。', de: 'Shader, Steuerung und Performance-Check sind am wertvollsten, wenn sie verständlich machen, was in der Welt passiert.', fr: 'Un shader, un contrôle et une vérification de performance comptent surtout lorsqu’ils aident le joueur à comprendre le monde.' },
    'Browse the real-time studies': { zh: '浏览实时研究', de: 'Echtzeitstudien ansehen', fr: 'Parcourir les études temps réel' },
    'PROJECT TYPE': { zh: '项目类型', de: 'PROJEKTTYP', fr: 'TYPE DE PROJET' },
    'MY CONTRIBUTION': { zh: '我的贡献', de: 'MEIN BEITRAG', fr: 'MA CONTRIBUTION' },
    'Project summary': { zh: '项目摘要', de: 'Projektzusammenfassung', fr: 'Résumé du projet' },
    'Project material': { zh: '项目素材', de: 'Projektmaterial', fr: 'Matériel du projet' },
    'Current context': { zh: '项目背景', de: 'Projektkontext', fr: 'Contexte du projet' },
    'My focus': { zh: '我的重点', de: 'Mein Schwerpunkt', fr: 'Mon axe de travail' },
    'Tools': { zh: '工具', de: 'Werkzeuge', fr: 'Outils' },
    'Scene assembly': { zh: '场景组装', de: 'Szenenaufbau', fr: 'Assemblage de scène' },
    'Contribution & assistance': { zh: '个人贡献与协助', de: 'Beitrag & Unterstützung', fr: 'Contribution et assistance' },
    'My scene and visual integration.': { zh: '我的场景与视觉整合。', de: 'Meine Szene und visuelle Integration.', fr: 'Ma scène et mon intégration visuelle.' },
    'GRADUATION PROJECT / CONTRIBUTED 3D MODELS': { zh: '毕业设计 / 3D 模型由合作者提供', de: 'ABSCHLUSSPROJEKT / 3D-MODELLE VON MITWIRKENDEN', fr: 'PROJET DE DIPLÔME / MODÈLES 3D FOURNIS PAR DES COLLABORATEURS' },
    'PROJECT SCENE CAPTURES': { zh: '项目场景截图', de: 'PROJEKTSZENEN-AUFNAHMEN', fr: 'CAPTURES DE SCÈNES DU PROJET' },
    'CONTRIBUTION & ASSISTANCE': { zh: '个人贡献与协助', de: 'BEITRAG & UNTERSTÜTZUNG', fr: 'CONTRIBUTION ET ASSISTANCE' },
    'PROJECT TOOL / BatchExtractMaterials.cs': { zh: '项目工具 / BatchExtractMaterials.cs', de: 'PROJEKTWERKZEUG / BatchExtractMaterials.cs', fr: 'OUTIL DU PROJET / BatchExtractMaterials.cs' },
    'Contribution and source notes': { zh: '贡献与来源说明', de: 'Beitrag und Quellenhinweise', fr: 'Contribution et notes de sources' },
    'Read the bilingual benchmark ↗': { zh: '阅读双语基准报告 ↗', de: 'Bilingualen Benchmark lesen ↗', fr: 'Lire le benchmark bilingue ↗' },
    'Download raw measurements ↓': { zh: '下载原始测量数据 ↓', de: 'Rohmessungen herunterladen ↓', fr: 'Télécharger les mesures brutes ↓' },
    'PENCIL': { zh: '笔触', de: 'PENCIL', fr: 'CRAYON' },
    'SSAO': { zh: 'SSAO 环境光遮蔽', de: 'SSAO', fr: 'SSAO' },
    'EVIDENCE': { zh: '证据', de: 'NACHWEIS', fr: 'PREUVES' },
    'Condition': { zh: '条件', de: 'Bedingung', fr: 'Condition' },
    'GPU median': { zh: 'GPU 中位数', de: 'GPU-Median', fr: 'Médiane GPU' },
    'GPU P95': { zh: 'GPU P95', de: 'GPU P95', fr: 'GPU P95' },
    'Whole-frame median': { zh: '全帧中位数', de: 'Gesamtbild-Median', fr: 'Médiane image complète' },
    'Whole-frame P95': { zh: '全帧 P95', de: 'Gesamtbild-P95', fr: 'P95 image complète' },
    'Baseline': { zh: '基线', de: 'Basislinie', fr: 'Référence' },
    'Pencil only': { zh: '仅笔触', de: 'Nur Pencil', fr: 'Crayon seul' },
    'Skip SSAO': { zh: '跳过 SSAO', de: 'SSAO überspringen', fr: 'Ignorer le SSAO' },
    'Combined': { zh: '组合优化', de: 'Kombiniert', fr: 'Combiné' },
    'Time in milliseconds; lower is better. Medians and P95 values are medians of the three per-run statistics.': { zh: '单位为毫秒，数值越低越好。中位数和 P95 均取三轮运行统计值的中位数。', de: 'Zeit in Millisekunden; niedriger ist besser. Median- und P95-Werte sind Mediane der drei Laufstatistiken.', fr: 'Temps en millisecondes ; plus bas signifie mieux. Les médianes et les P95 sont les médianes des statistiques de trois exécutions.' },
    'SCENES, MATERIALS & LIGHT / 2026': { zh: '场景、材质与灯光 / 2026', de: 'SZENEN, MATERIALIEN & LICHT / 2026', fr: 'SCÈNES, MATÉRIAUX & LUMIÈRE / 2026' },
    'LIN ZHUONA / GRADUATION PROJECT': { zh: 'LIN ZHUONA / 毕业设计', de: 'LIN ZHUONA / ABSCHLUSSPROJEKT', fr: 'LIN ZHUONA / PROJET DE DIPLÔME' },
    'SCENES': { zh: '场景', de: 'SZENEN', fr: 'SCÈNES' },
    'MATERIALS & LIGHT': { zh: '材质与灯光', de: 'MATERIALIEN & LICHT', fr: 'MATÉRIAUX & LUMIÈRE' },
    'TOOLS': { zh: '工具', de: 'WERKZEUGE', fr: 'OUTILS' },
    'Materials & lighting': { zh: '材质与灯光', de: 'Materialien & Licht', fr: 'Matériaux et lumière' },
    'AI-assisted tool integration': { zh: 'AI 辅助的工具整合', de: 'KI-gestützte Werkzeug-Integration', fr: 'Intégration d’outils assistée par IA' },
    'Scene assembly · Materials · Lighting · Tool integration': { zh: '场景组装 · 材质 · 灯光 · 工具整合', de: 'Szenenaufbau · Materialien · Licht · Werkzeug-Integration', fr: 'Assemblage de scène · Matériaux · Lumière · Intégration d’outils' },
    'Graduation project / 3D models by collaborators': { zh: '毕业设计 / 3D 模型由合作者提供', de: 'Abschlussprojekt / 3D-Modelle von Mitwirkenden', fr: 'Projet de diplôme / modèles 3D fournis par des collaborateurs' },
    'MODEL ASSETS': { zh: '模型素材', de: 'MODELLASSETS', fr: 'MODÈLES' },
    'Embedded material extraction': { zh: '提取内嵌材质', de: 'Eingebettete Materialien extrahieren', fr: 'Extraction des matériaux intégrés' },
    'External material assets': { zh: '独立材质资产', de: 'Externe Materialassets', fr: 'Matériaux externes' },
    'Remapped model references': { zh: '重新映射模型引用', de: 'Neu verknüpfte Modellreferenzen', fr: 'Références de modèle remappées' },
    'Case chapters': { zh: '案例章节', de: 'Fallstudienkapitel', fr: 'Chapitres de l’étude' },
    'Overview': { zh: '概览', de: 'Überblick', fr: 'Aperçu' },
    'Scenes': { zh: '场景', de: 'Szenen', fr: 'Scènes' },
    'Materials': { zh: '材质', de: 'Materialien', fr: 'Matériaux' },
    'Workflow': { zh: '工作流程', de: 'Workflow', fr: 'Processus' },
    'Contribution': { zh: '个人贡献', de: 'Beitrag', fr: 'Contribution' },
    'Performance': { zh: '性能', de: 'Performance', fr: 'Performance' },
    'Ⅱ Pause motion': { zh: 'Ⅱ 暂停动态', de: 'Ⅱ Bewegung pausieren', fr: 'Ⅱ Mettre le mouvement en pause' },
    'Scroll to explore ↓': { zh: '向下浏览 ↓', de: 'Zum Erkunden scrollen ↓', fr: 'Faire défiler pour explorer ↓' },
    'Warm corridor': { zh: '暖光走廊', de: 'Warmer Korridor', fr: 'Couloir chaleureux' },
    'A second reading': { zh: '另一种观察', de: 'Eine zweite Lesart', fr: 'Une seconde lecture' },
    '01 Overview': { zh: '01 概览', de: '01 Überblick', fr: '01 Aperçu' },
    '02 Scenes': { zh: '02 场景', de: '02 Szenen', fr: '02 Scènes' },
    '03 Materials': { zh: '03 材质', de: '03 Materialien', fr: '03 Matériaux' },
    '04 Workflow': { zh: '04 工作流程', de: '04 Workflow', fr: '04 Processus' },
    '05 Contribution': { zh: '05 个人贡献', de: '05 Beitrag', fr: '05 Contribution' },
    '06 Performance': { zh: '06 性能', de: '06 Performance', fr: '06 Performance' },
    '02 / PROJECT SCENE CAPTURES': { zh: '02 / 项目场景截图', de: '02 / PROJEKTSZENEN', fr: '02 / CAPTURES DE SCÈNES' },
    '03 / MATERIALS AS A COMMON LANGUAGE': { zh: '03 / 材质作为共同语言', de: '03 / MATERIALIEN ALS GEMEINSAME SPRACHE', fr: '03 / LES MATÉRIAUX COMME LANGAGE COMMUN' },
    '04 / TOOLS IN THE ACTUAL PROJECT': { zh: '04 / 项目中的实际工具', de: '04 / WERKZEUGE IM PROJEKT', fr: '04 / OUTILS DU PROJET' },
    '05 / MY CONTRIBUTION': { zh: '05 / 我的贡献', de: '05 / MEIN BEITRAG', fr: '05 / MA CONTRIBUTION' },
    '06 / WINDOWS RENDERING BENCHMARK': { zh: '06 / Windows 渲染基准', de: '06 / WINDOWS-RENDERING-BENCHMARK', fr: '06 / BENCHMARK DE RENDU WINDOWS' },
    '01 / Warm corridor': { zh: '01 / 暖光走廊', de: '01 / Warmer Korridor', fr: '01 / Couloir chaleureux' },
    '02 / A second reading': { zh: '02 / 另一种观察', de: '02 / Eine zweite Lesart', fr: '02 / Une seconde lecture' },
    'Unconditional pencil evaluation; SSAO enabled.': { zh: '无条件笔触评估；开启 SSAO。', de: 'Bedingungslose Pencil-Auswertung; SSAO aktiviert.', fr: 'Évaluation crayon non conditionnelle ; SSAO activé.' },
    'Conditional pencil evaluation; SSAO skipped.': { zh: '有条件笔触评估；跳过 SSAO。', de: 'Bedingte Pencil-Auswertung; SSAO übersprungen.', fr: 'Évaluation crayon conditionnelle ; SSAO ignoré.' },
    'GPU valid-sample median': { zh: 'GPU 有效样本中位数', de: 'GPU-Median gültiger Stichproben', fr: 'Médiane des échantillons GPU valides' },
    'Repeated measurement': { zh: '重复测量', de: 'Wiederholte Messung', fr: 'Mesure répétée' },
    'Explore the workflow ↑': { zh: '查看工作流程 ↑', de: 'Workflow ansehen ↑', fr: 'Voir le processus ↑' },
    'View all projects ↗': { zh: '查看全部项目 ↗', de: 'Alle Projekte ansehen ↗', fr: 'Voir tous les projets ↗' },
    "Skip to case study": {"zh": "跳到项目案例", "de": "Zur Fallstudie springen", "fr": "Aller à l’étude de cas"},
    "↖ All projects": {"zh": "↖ 全部项目", "de": "↖ Alle Projekte", "fr": "↖ Tous les projets"},
    "Previous: UniMeal": {"zh": "上一个项目：UniMeal", "de": "Zurück: UniMeal", "fr": "Précédent : UniMeal"},
    "Direction, integration and tuning.": {"zh": "方向、整合与调校。", "de": "Ausrichtung, Integration und Abstimmung.", "fr": "Direction, intégration et réglage."},
    "01 / DIRECTION": {"zh": "01 / 视觉方向", "de": "01 / AUSRICHTUNG", "fr": "01 / DIRECTION"},
    "02 / INTEGRATION": {"zh": "02 / 场景整合", "de": "02 / INTEGRATION", "fr": "02 / INTÉGRATION"},
    "03 / WORKFLOW": {"zh": "03 / 工作流程", "de": "03 / WORKFLOW", "fr": "03 / PROCESSUS"},
    "01 / SPECIFY": {"zh": "01 / 明确要求", "de": "01 / SPEZIFIZIEREN", "fr": "01 / SPÉCIFIER"},
    "02 / INTEGRATE": {"zh": "02 / 接入项目", "de": "02 / INTEGRIEREN", "fr": "02 / INTÉGRER"},
    "03 / TEST": {"zh": "03 / 测试结果", "de": "03 / TESTEN", "fr": "03 / TESTER"},
    "SURFACES": {"zh": "表面", "de": "OBERFLÄCHEN", "fr": "SURFACES"},
    "LIGHT": {"zh": "灯光", "de": "LICHT", "fr": "LUMIÈRE"},
    "REVIEW": {"zh": "复核", "de": "PRÜFUNG", "fr": "VÉRIFICATION"},
    "Art workflow tools": {"zh": "美术工作流工具", "de": "Werkzeuge im Art-Workflow", "fr": "Outils du workflow artistique"},
    "01 / Extract": {"zh": "01 / 提取", "de": "01 / EXTRAHIEREN", "fr": "01 / EXTRAIRE"},
    "02 / Assign maps": {"zh": "02 / 分配贴图", "de": "02 / TEXTUREN ZUWEISEN", "fr": "02 / ASSIGNER LES TEXTURES"},
    "03 / Repair": {"zh": "03 / 修复", "de": "03 / REPARIEREN", "fr": "03 / RÉPARER"},
    "04 / Lighting": {"zh": "04 / 灯光", "de": "04 / BELEUCHTUNG", "fr": "04 / ÉCLAIRAGE"},
    "TEXTURE INPUTS": {"zh": "贴图输入", "de": "TEXTUREINGABEN", "fr": "ENTRÉES DE TEXTURE"},
    "MESH PATH": {"zh": "网格路径", "de": "MESH-PFAD", "fr": "CHEMIN DU MAILLAGE"},
    "REFLECTION & EVIDENCE": {"zh": "复盘与证据", "de": "REFLEXION & NACHWEIS", "fr": "RETOUR & PREUVES"},
    "01 / A SHARED VISUAL LANGUAGE": {"zh": "01 / 共同的视觉语言", "de": "01 / EINE GEMEINSAME VISUELLE SPRACHE", "fr": "01 / UN LANGAGE VISUEL COMMUN"},
    "Enlarge warm corridor capture": {"zh": "放大暖光走廊截图", "de": "Aufnahme des warmen Korridors vergrößern", "fr": "Agrandir la capture du couloir chaleureux"},
    "Enlarge second corridor capture": {"zh": "放大第二张走廊截图", "de": "Zweite Korridoraufnahme vergrößern", "fr": "Agrandir la seconde capture du couloir"},
    "Enlarge benchmark baseline": {"zh": "放大基线截图", "de": "Basisaufnahme vergrößern", "fr": "Agrandir la capture de référence"},
    "Enlarge combined benchmark": {"zh": "放大组合优化截图", "de": "Kombinierte Aufnahme vergrößern", "fr": "Agrandir la capture combinée"},
    "Color, surface response and local lighting establish a soft, toy-like atmosphere.": {"zh": "色彩、表面反馈和局部灯光共同营造柔和的玩具感氛围。", "de": "Farbe, Oberflächenreaktion und lokales Licht schaffen eine weiche, spielzeugartige Atmosphäre.", "fr": "La couleur, la réaction des surfaces et la lumière locale créent une atmosphère douce, presque jouet."},
    "A different scene capture makes the material and lighting relationships visible.": {"zh": "另一张场景截图让材质与灯光之间的关系更清楚。", "de": "Eine zweite Szene macht die Beziehung zwischen Material und Licht sichtbar.", "fr": "Une autre vue de la scène rend visibles les relations entre matériaux et lumière."},
    "NEXT / 05 — SPACE & ATMOSPHERE": {"zh": "下一项目 / 05 — 空间与氛围", "de": "NÄCHSTES / 05 — RAUM & ATMOSPHÄRE", "fr": "SUIVANT / 05 — ESPACE & ATMOSPHÈRE"},
    "↖ Previous: UniMeal": {"zh": "↖ 上一个项目：UniMeal", "de": "↖ Zurück: UniMeal", "fr": "↖ Précédent : UniMeal"},
    "Stylized rendering, brush interaction and measured performance work.": {"zh": "风格化渲染、笔触互动与可测量的性能实践。", "de": "Stilisierte Darstellung, Pinselinteraktion und gemessene Performance.", "fr": "Rendu stylisé, interaction au pinceau et performance mesurée."},
    "Water, lighting, character effects and reusable real-time controls.": {"zh": "水体、灯光、角色效果与可复用的实时控制。", "de": "Wasser, Beleuchtung, Charaktereffekte und wiederverwendbare Echtzeitsteuerung.", "fr": "Eau, éclairage, effets de personnage et contrôles temps réel réutilisables."},
    "Enemy systems, QTEs and combat feedback within a team action RPG prototype.": {"zh": "团队动作角色扮演原型中的敌人系统、QTE 与战斗反馈。", "de": "Gegnersysteme, QTEs und Kampf-Feedback in einem Team-Action-RPG-Prototyp.", "fr": "Systèmes ennemis, QTE et feedback de combat dans un prototype d’action-RPG en équipe."},
    "Environment interaction · 2026": {"zh": "环境交互 · 2026", "de": "Umweltinteraktion · 2026", "fr": "Interaction environnementale · 2026"},
    "Rendering · Technical art · 2026": {"zh": "渲染 · 技术美术 · 2026", "de": "Rendering · Technical Art · 2026", "fr": "Rendu · Art technique · 2026"},
    "Shaders · Tools · 2026": {"zh": "着色器 · 工具 · 2026", "de": "Shader · Werkzeuge · 2026", "fr": "Shaders · Outils · 2026"},
    "Gameplay systems · 2026": {"zh": "玩法系统 · 2026", "de": "Gameplay-Systeme · 2026", "fr": "Systèmes de gameplay · 2026"},
    "01 / ENVIRONMENTAL FEEDBACK": {"zh": "01 / 环境反馈", "de": "01 / UMWELTFEEDBACK", "fr": "01 / RETOUR ENVIRONNEMENTAL"},
    "02 / REAL-TIME RENDERING": {"zh": "02 / 实时渲染", "de": "02 / ECHTZEITRENDERING", "fr": "02 / RENDU TEMPS RÉEL"},
    "03 / SHADERS & TOOLS": {"zh": "03 / 着色器与工具", "de": "03 / SHADER & WERKZEUGE", "fr": "03 / SHADERS & OUTILS"},
    "04 / GAMEPLAY SYSTEMS": {"zh": "04 / 玩法系统", "de": "04 / GAMEPLAY-SYSTEME", "fr": "04 / SYSTÈMES DE GAMEPLAY"},
    "Sometimes an image,": {"zh": "有时是一张图像，", "de": "Manchmal beginnt es mit einem Bild,", "fr": "Parfois, une image,"},
    "sometimes a “what if” is the beginning.": {"zh": "有时是一句“如果呢”，就是开始。", "de": "manchmal mit einem „Was wäre, wenn?“.", "fr": "parfois avec un « et si ? » comme point de départ."},
    "I study Digital Media Technology and work across games, real-time rendering, environments and mobile interfaces. I develop ideas through building, adjusting and testing experiences.": {"zh": "我学习数字媒体技术，关注游戏、实时渲染、环境和移动界面。我通过制作、调整和测试体验来推进想法。", "de": "Ich studiere Digital Media Technology und arbeite an Spielen, Echtzeit-Rendering, Umgebungen und mobilen Interfaces. Ideen entwickle ich durch Bauen, Abstimmen und Testen.", "fr": "J’étudie les technologies des médias numériques et je travaille sur les jeux, le rendu temps réel, les environnements et les interfaces mobiles. Je développe mes idées en construisant, réglant et testant des expériences."},
    "I want to explore how visual design and interaction can work together to create meaningful experiences.": {"zh": "我想继续探索视觉设计与互动如何协作，形成有意义的体验。", "de": "Ich möchte erforschen, wie visuelles Design und Interaktion gemeinsam bedeutungsvolle Erfahrungen schaffen.", "fr": "Je veux explorer la manière dont design visuel et interaction peuvent s’associer pour créer des expériences qui comptent."},
    "01 / GAMEPLAY SYSTEMS Last Ember Enemy architecture, QTEs, destructible obstacles and combat feedback.": {"zh": "01 / 玩法系统 Last Ember 敌人架构、QTE、可破坏障碍与战斗反馈。", "de": "01 / GAMEPLAY-SYSTEME Last Ember Gegnerarchitektur, QTEs, zerstörbare Hindernisse und Kampf-Feedback.", "fr": "01 / SYSTÈMES DE GAMEPLAY Last Ember Architecture ennemie, QTE, obstacles destructibles et feedback de combat."},
    "02 / RENDERING Oh No My Painting Stylized rendering, brush interaction and measured performance work.": {"zh": "02 / 渲染 Oh No My Painting 风格化渲染、笔触互动与可测量的性能实践。", "de": "02 / RENDERING Oh No My Painting Stilisierte Darstellung, Pinselinteraktion und gemessene Performance.", "fr": "02 / RENDU Oh No My Painting Rendu stylisé, interaction au pinceau et performance mesurée."},
    "03 / SHADERS & TOOLS SpikeBall Water, lighting, character effects and reusable real-time controls.": {"zh": "03 / 着色器与工具 SpikeBall 水体、灯光、角色效果与可复用的实时控制。", "de": "03 / SHADER & WERKZEUGE SpikeBall Wasser, Beleuchtung, Charaktereffekte und wiederverwendbare Echtzeitsteuerung.", "fr": "03 / SHADERS & OUTILS SpikeBall Eau, éclairage, effets de personnage et contrôles temps réel réutilisables."},
    "04 / INTEGRATION Pig Escape Multiplayer gameplay, AI, UI and performance-aware integration.": {"zh": "04 / 整合 Pig Escape 多人玩法、AI、界面与性能意识下的整合。", "de": "04 / INTEGRATION Pig Escape Multiplayer-Gameplay, KI, UI und performancebewusste Integration.", "fr": "04 / INTÉGRATION Pig Escape Gameplay multijoueur, IA, interface et intégration attentive aux performances."},
    "LIN ZHUONA / CREATIVE EXPLORATIONS": {"zh": "LIN ZHUONA / 创意探索", "de": "LIN ZHUONA / KREATIVE ERKUNDUNGEN", "fr": "LIN ZHUONA / EXPLORATIONS CRÉATIVES"},
    "Play takes": {"zh": "游玩，", "de": "Spielen formt", "fr": "Le jeu donne"},
    "shape.": {"zh": "塑造形态。", "de": "Form.", "fr": "forme."},
    "Turning ideas into experiences.": {"zh": "把想法变成体验。", "de": "Ideen werden zu Erfahrungen.", "fr": "Transformer les idées en expériences."},
    "Exploring games, spaces and interaction.": {"zh": "探索游戏、空间与互动。", "de": "Spiele, Räume und Interaktion erkunden.", "fr": "Explorer jeux, espaces et interactions."},
    "Building real-time worlds with shaders, tools": {"zh": "用着色器、工具和系统", "de": "Echtzeitwelten mit Shadern und Werkzeugen", "fr": "Créer des mondes temps réel avec des shaders et des outils"},
    "and playable systems.": {"zh": "构建可玩的实时世界。", "de": "und spielbaren Systemen bauen.", "fr": "et des systèmes jouables."},
    "From a curious question,": {"zh": "从一个好奇的问题，", "de": "Von einer neugierigen Frage", "fr": "D’une question curieuse"},
    "to an inhabitable": {"zh": "走进一个可以体验的", "de": "zu einer bewohnbaren", "fr": "à un monde"},
    "world.": {"zh": "世界。", "de": "Welt.", "fr": "habitable."},
    "I am Lin Zhuona, an undergraduate in Digital Media Technology. My practice connects games, real-time visuals and interface design, exploring how space and feedback shape the way we act.": {"zh": "我是林卓娜，一名数字媒体技术本科生。我的实践连接游戏、实时视觉与界面设计，探索空间和反馈如何影响我们的行动。", "de": "Ich bin Lin Zhuona und studiere Digital Media Technology. Meine Praxis verbindet Spiele, Echtzeitgrafik und Interface-Design und untersucht, wie Raum und Feedback unser Handeln prägen.", "fr": "Je suis Lin Zhuona, étudiante en Digital Media Technology. Ma pratique relie jeux, visuels temps réel et design d’interface pour explorer la manière dont l’espace et le retour influencent nos actions."},
    "Technical art for": {"zh": "面向实时世界的", "de": "Technische Kunst für", "fr": "L’art technique pour les"},
    "real-time worlds.": {"zh": "技术美术。", "de": "Echtzeitwelten.", "fr": "mondes temps réel."},
    "I build playable experiences where shaders, tools, systems and visual feedback work together. The projects below show the parts of that practice that are most useful to a production team.": {"zh": "我构建让着色器、工具、系统和视觉反馈共同工作的可玩体验。下面的项目展示了这套实践中最适合生产团队的部分。", "de": "Ich entwickle spielbare Erfahrungen, in denen Shader, Werkzeuge, Systeme und visuelles Feedback zusammenspielen. Die folgenden Projekte zeigen die für Produktionsteams wichtigsten Teile dieser Praxis.", "fr": "Je crée des expériences jouables où shaders, outils, systèmes et retours visuels fonctionnent ensemble. Les projets ci-dessous montrent les aspects les plus utiles de cette pratique pour une équipe de production."},
    "Weather, waterlines and surface feedback in an Unreal Engine study.": {"zh": "在 Unreal Engine 研究中探索天气、水线与表面反馈。", "de": "Wetter, Wasserlinien und Oberflächenfeedback in einer Unreal-Engine-Studie.", "fr": "Météo, lignes d’eau et réactions de surface dans une étude Unreal Engine."},
    "ENVIRONMENT INTERACTION STUDY": {"zh": "环境交互研究", "de": "STUDIE ZUR UMWELTINTERAKTION", "fr": "ÉTUDE D’INTERACTION ENVIRONNEMENTALE"},
    "A PLAYABLE STUDY IN CHANGE": {"zh": "关于变化的可玩研究", "de": "EINE SPIELBARE STUDIE DES WANDELS", "fr": "UNE ÉTUDE JOUABLE DU CHANGEMENT"},
    "A small ball.": {"zh": "一颗小球。", "de": "Ein kleiner Ball.", "fr": "Une petite balle."},
    "A landscape that responds.": {"zh": "一个会回应的世界。", "de": "Eine Landschaft, die reagiert.", "fr": "Un paysage qui réagit."},
    "Play the film": {"zh": "播放影片", "de": "Film abspielen", "fr": "Lire le film"},
    "1 MIN 23 SEC · IN-ENGINE CAPTURE": {"zh": "1 分 23 秒 · 引擎内录制", "de": "1 MIN 23 SEK. · IN-ENGINE-AUFNAHME", "fr": "1 MIN 23 S · CAPTURE DANS LE MOTEUR"},
    "EXPLORE THE FILM": {"zh": "探索影片", "de": "FILM ERKUNDEN", "fr": "EXPLORER LE FILM"},
    "Video chapters": {"zh": "视频章节", "de": "Videokapitel", "fr": "Chapitres vidéo"},
    "Grass contact": {"zh": "草地触点", "de": "Graskontakt", "fr": "Contact avec l’herbe"},
    "Water ripples": {"zh": "水面涟漪", "de": "Wasserwellen", "fr": "Ondulations de l’eau"},
    "Four seasons": {"zh": "四季变化", "de": "Vier Jahreszeiten", "fr": "Quatre saisons"},
    "Snow tracks": {"zh": "雪地痕迹", "de": "Schneespuren", "fr": "Traces dans la neige"},
    "Across the waterline": {"zh": "穿过水线", "de": "Über die Wasserlinie", "fr": "À travers la ligne d’eau"},
    "THE IDEA": {"zh": "核心想法", "de": "DIE IDEE", "fr": "L’IDÉE"},
    "Let the world": {"zh": "让世界", "de": "Lass die Welt", "fr": "Laisser le monde"},
    "notice the player.": {"zh": "注意到玩家。", "de": "den Spieler wahrnehmen.", "fr": "remarquer le joueur."},
    "A player ball connects the scene’s grass, water and snow. Each surface responds in its own way, while seasonal weather changes the atmosphere and the state of the ground.": {"zh": "一颗玩家控制的小球连接起场景中的草、水和雪。每种表面都有自己的回应方式，季节天气则改变氛围与地面状态。", "de": "Ein Spielerball verbindet Gras, Wasser und Schnee der Szene. Jede Oberfläche reagiert auf eigene Weise, während das Wetter Atmosphäre und Bodenzustand verändert.", "fr": "Une balle contrôlée par le joueur relie l’herbe, l’eau et la neige. Chaque surface réagit à sa manière, tandis que la météo saisonnière change l’atmosphère et l’état du sol."},
    "Individual study": {"zh": "个人研究", "de": "Einzelstudie", "fr": "Étude individuelle"},
    "Environmental feedback": {"zh": "环境反馈", "de": "Umweltfeedback", "fr": "Retour environnemental"},
    "Blueprints & materials": {"zh": "蓝图与材质", "de": "Blueprints & Materialien", "fr": "Blueprints & matériaux"},
    "A CHANGING ATMOSPHERE": {"zh": "变化中的氛围", "de": "EINE WECHSELNDE ATMOSPHÄRE", "fr": "UNE ATMOSPHÈRE CHANGEANTE"},
    "The same place.": {"zh": "同一个地方。", "de": "Derselbe Ort.", "fr": "Le même endroit."},
    "A different season.": {"zh": "不同的季节。", "de": "Eine andere Jahreszeit.", "fr": "Une autre saison."},
    "Four weather presets share one scene. Mist, rain, wind and snow blend over time; wetness and snow coverage keep their own state.": {"zh": "四种天气预设共享同一个场景。雾、雨、风和雪随时间融合，湿润度与积雪覆盖保持各自状态。", "de": "Vier Wettervoreinstellungen teilen eine Szene. Nebel, Regen, Wind und Schnee verschmelzen über die Zeit, während Nässe und Schneedecke ihren eigenen Zustand behalten.", "fr": "Quatre préréglages météo partagent une scène. Brume, pluie, vent et neige se fondent dans le temps, tandis que l’humidité et la couverture neigeuse gardent leur propre état."},
    "Season captures": {"zh": "季节截图", "de": "Jahreszeitenaufnahmen", "fr": "Captures des saisons"},
    "Clear skies. Rain stops, the ground dries slowly, and accumulated snow begins to recede.": {"zh": "天空放晴。雨停后地面缓慢变干，积雪开始消退。", "de": "Der Himmel klart auf. Der Regen endet, der Boden trocknet langsam und der angesammelte Schnee geht zurück.", "fr": "Le ciel s’éclaircit. La pluie cesse, le sol sèche lentement et la neige accumulée commence à reculer."},
    "Inside the weather system": {"zh": "天气系统内部", "de": "Im Wettersystem", "fr": "Dans le système météo"},
    "AT THE WATER’S EDGE": {"zh": "在水的边缘", "de": "AM WASSERRAND", "fr": "AU BORD DE L’EAU"},
    "Two worlds.": {"zh": "两个世界。", "de": "Zwei Welten.", "fr": "Deux mondes."},
    "One frame.": {"zh": "同一画面。", "de": "Ein Bild.", "fr": "Une image."},
    "As the camera meets the surface, a per-pixel waterline reveals the air-side scene and the pond below. Tilt the view, submerge, then emerge with water still on the lens.": {"zh": "当镜头接触水面时，逐像素水线同时揭示空气中的场景与水下池面。倾斜、下潜，再带着镜头上的水滴重新浮出水面。", "de": "Wenn die Kamera auf die Oberfläche trifft, zeigt eine pixelgenaue Wasserlinie die Szene über und unter dem Teich. Die Ansicht kippt, taucht ein und kommt mit Wasser auf der Linse wieder heraus.", "fr": "Lorsque la caméra rencontre la surface, une ligne d’eau par pixel révèle la scène dans l’air et l’étang dessous. Inclinez la vue, plongez, puis remontez avec l’eau encore sur l’objectif."},
    "Inside the camera effects": {"zh": "镜头效果内部", "de": "In den Kameraeffekten", "fr": "Dans les effets de caméra"},
    "CONTACT LEAVES A TRACE": {"zh": "触点留下痕迹", "de": "KONTAKT HINTERLÄSST EINE SPUR", "fr": "LE CONTACT LAISSE UNE TRACE"},
    "Three surfaces.": {"zh": "三种表面。", "de": "Drei Oberflächen.", "fr": "Trois surfaces."},
    "Three kinds of memory.": {"zh": "三种记忆。", "de": "Drei Arten von Erinnerung.", "fr": "Trois formes de mémoire."},
    "World position, radius, velocity and grounded state form a shared contact source. Each material decides how long to remember it.": {"zh": "世界位置、半径、速度和接地状态共同组成触点来源。每种材质决定自己要记住这次触碰多久。", "de": "Weltposition, Radius, Geschwindigkeit und Bodenkontakt bilden eine gemeinsame Kontaktquelle. Jedes Material entscheidet, wie lange es sich erinnert.", "fr": "La position dans le monde, le rayon, la vitesse et l’état au sol forment une source de contact commune. Chaque matériau décide combien de temps s’en souvenir."},
    "Grass": {"zh": "草地", "de": "Gras", "fr": "Herbe"},
    "Water": {"zh": "水面", "de": "Wasser", "fr": "Eau"},
    "Snow": {"zh": "雪地", "de": "Schnee", "fr": "Neige"},
    "Immediate contact. Plants bend during movement and relax when the player stops.": {"zh": "即时反馈。植物在移动时弯曲，玩家停下后逐渐恢复。", "de": "Sofortiger Kontakt. Pflanzen biegen sich während der Bewegung und entspannen sich, wenn der Spieler anhält.", "fr": "Contact immédiat. Les plantes se courbent pendant le mouvement et se relâchent quand le joueur s’arrête."},
    "A brief memory. Eight ripple-event slots hold recent contact, then let it fade.": {"zh": "短暂记忆。八个涟漪事件槽保存最近的触点，然后让它逐渐消退。", "de": "Eine kurze Erinnerung. Acht Wellenereignisse speichern jüngsten Kontakt und lassen ihn dann verblassen.", "fr": "Une mémoire brève. Huit emplacements d’ondulation gardent le contact récent, puis le laissent disparaître."},
    "A lasting trace. Render-target history drives the snow’s appearance and grass displacement.": {"zh": "持久痕迹。渲染目标历史驱动雪地外观与草地位移。", "de": "Eine bleibende Spur. Die Render-Target-Historie steuert das Aussehen des Schnees und die Grasverformung.", "fr": "Une trace durable. L’historique du render target pilote l’apparence de la neige et le déplacement de l’herbe."},
    "Watch grass contact": {"zh": "观看草地触点", "de": "Graskontakt ansehen", "fr": "Voir le contact avec l’herbe"},
    "Watch water ripples": {"zh": "观看水面涟漪", "de": "Wasserwellen ansehen", "fr": "Voir les ondulations de l’eau"},
    "Watch snow tracks": {"zh": "观看雪地痕迹", "de": "Schneespuren ansehen", "fr": "Voir les traces dans la neige"},
    "MAKING & REVIEW": {"zh": "制作与复盘", "de": "HERSTELLUNG & REVIEW", "fr": "FABRICATION & RETOUR"},
    "Making the world": {"zh": "让世界", "de": "Die Welt", "fr": "Faire réagir"},
    "respond.": {"zh": "作出回应。", "de": "reagieren.", "fr": "le monde."},
    "My contribution": {"zh": "我的贡献", "de": "Mein Beitrag", "fr": "Ma contribution"},
    "I defined effect requirements, reviewed the visual results, and directed parameter adjustments and acceptance. Blueprint and material implementation, integration and tests used Codex / AI assistance.": {"zh": "我定义效果需求，复核视觉结果，并负责参数调整与验收。蓝图和材质的实现、整合与测试使用了 Codex / AI 协助。", "de": "Ich definierte die Effektanforderungen, prüfte die visuellen Ergebnisse und leitete Parameteranpassungen und Abnahme. Blueprint- und Materialimplementierung, Integration und Tests erfolgten mit Codex-/KI-Unterstützung.", "fr": "J’ai défini les exigences d’effets, revu les résultats visuels et dirigé les ajustements de paramètres et la validation. L’implémentation Blueprint et matériau, l’intégration et les tests ont utilisé l’aide de Codex / IA."},
    "The forest and cabin scene uses external environment assets, including Maarten Hof’s Modular Rural Cabins.": {"zh": "森林与小屋场景使用了外部环境资产，其中包括 Maarten Hof 的 Modular Rural Cabins。", "de": "Die Wald- und Hüttenszene nutzt externe Umgebungsassets, darunter Maarten Hofs Modular Rural Cabins.", "fr": "La scène de forêt et de cabane utilise des assets d’environnement externes, dont Modular Rural Cabins de Maarten Hof."},
    "Project details & capture notes": {"zh": "项目详情与录制笔记", "de": "Projektdetails & Aufnahmenotizen", "fr": "Détails du projet et notes de capture"},
    "KEEP EXPLORING": {"zh": "继续探索", "de": "WEITER ENTDECKEN", "fr": "CONTINUER À EXPLORER"},
    "All the": {"zh": "全部", "de": "Alle", "fr": "Tout le"},
    "work.": {"zh": "作品。", "de": "Werk.", "fr": "travail."},
    "Contact sequence: world position to material response to trace memory": {"zh": "触点过程：世界位置到材质反馈，再到痕迹记忆", "de": "Kontaktfolge: Weltposition, Materialreaktion und Spurgedächtnis", "fr": "Séquence de contact : position, réaction du matériau et mémoire de trace"},
    "WORLD POSITION": {"zh": "世界位置", "de": "WELTPOSITION", "fr": "POSITION DANS LE MONDE"},
    "MATERIAL RESPONSE": {"zh": "材质反馈", "de": "MATERIALREAKTION", "fr": "RÉACTION DU MATÉRIAU"},
    "TRACE MEMORY": {"zh": "痕迹记忆", "de": "SPURGEDÄCHTNIS", "fr": "MÉMOIRE DE TRACE"},
    "GAMES · REAL-TIME VISUALS · INTERACTION": {"zh": "游戏 · 实时视觉 · 互动", "de": "SPIELE · ECHTZEITGRAFIK · INTERAKTION", "fr": "JEUX · VISUELS TEMPS RÉEL · INTERACTION"},
    "UNITY TECHNICAL ART · REAL-TIME RENDERING · SHADERS · TOOLS": {"zh": "Unity 技术美术 · 实时渲染 · 着色器 · 工具", "de": "UNITY TECHNICAL ART · ECHTZEITRENDERING · SHADER · WERKZEUGE", "fr": "ART TECHNIQUE UNITY · RENDU TEMPS RÉEL · SHADERS · OUTILS"},
    "01 — A STUDY IN FLOW": {"zh": "01 — 流动研究", "de": "01 — EINE STUDIE DES FLUSSES", "fr": "01 — UNE ÉTUDE DU FLUX"},
    "TOUCH THE UNEXPECTED": {"zh": "触碰意料之外", "de": "DAS UNERWARTETE BERÜHREN", "fr": "TOUCHER L’INATTENDU"},
    "THE WORKING FOCUS": {"zh": "工作重点", "de": "DER ARBEITSFOKUS", "fr": "L’AXE DE TRAVAIL"},
    "Play the 83-second demonstration": {"zh": "播放 83 秒演示", "de": "83-Sekunden-Demo abspielen", "fr": "Lire la démo de 83 secondes"},
    "About the study": {"zh": "关于本研究", "de": "Über die Studie", "fr": "À propos de l’étude"},
    "FOCUS": {"zh": "重点", "de": "FOKUS", "fr": "AXE"},
    "MADE WITH": {"zh": "使用", "de": "GEMACHT MIT", "fr": "RÉALISÉ AVEC"},
    "SAME-VIEW ENGINE CAPTURES": {"zh": "同一视角的引擎截图", "de": "ENGINE-AUFNAHMEN AUS DERSELBEN ANSICHT", "fr": "CAPTURES MOTEUR DEPUIS LA MÊME VUE"},
    "The boundary follows the camera’s tilt.": {"zh": "水线随镜头倾斜而变化。", "de": "Die Wasserlinie folgt der Neigung der Kamera.", "fr": "La ligne d’eau suit l’inclinaison de la caméra."},
    "Depth softens the scene into blue-green.": {"zh": "深度让场景变成蓝绿色。", "de": "Die Tiefe macht die Szene blaugrün und weich.", "fr": "La profondeur adoucit la scène en bleu-vert."},
    "Droplets remain after the camera emerges.": {"zh": "镜头浮出水面后仍留有水滴。", "de": "Nach dem Auftauchen bleiben Tropfen auf der Kamera.", "fr": "Des gouttes restent après la sortie de l’eau."},
    "Watch the waterline sequence": {"zh": "观看水线片段", "de": "Wasserliniensequenz ansehen", "fr": "Voir la séquence de la ligne d’eau"},
    "Inside the camera effects": {"zh": "镜头效果内部", "de": "In den Kameraeffekten", "fr": "Dans les effets de caméra"},
    "Grass bends around the moving contact source.": {"zh": "草地围绕移动触点弯曲。", "de": "Gras biegt sich um die bewegte Kontaktquelle.", "fr": "L’herbe se courbe autour de la source de contact en mouvement."},
    "Circular ripples spread from shallow-water contact.": {"zh": "浅水触点向外扩散出环形涟漪。", "de": "Kreisförmige Wellen breiten sich vom Kontakt im flachen Wasser aus.", "fr": "Des ondulations circulaires partent du contact en eau peu profonde."},
    "The player leaves persistent tracks in the snow.": {"zh": "玩家在雪地留下持久痕迹。", "de": "Der Spieler hinterlässt dauerhafte Spuren im Schnee.", "fr": "Le joueur laisse des traces persistantes dans la neige."},
    "Capture sources & credits": {"zh": "录制来源与版权说明", "de": "Aufnahmequellen & Credits", "fr": "Sources de capture et crédits"},
  };

  const originals = new WeakMap();
  const originalAttributes = new WeakMap();
  const storageKey = 'lin-zhuona-language';
  const originalPageTitle = document.title;

  const textFor = (key, language) => {
    const entry = dictionary[key];
    return entry?.[language] || key;
  };

  const richTranslations = {
    'about-headline': {
      en: 'Sometimes an image, <br>sometimes a <span class="serif">“what if” </span>is the beginning. ',
      zh: '有时是一张图像，<br>有时一句<span class="serif">“如果呢”</span>就是开始。',
      de: 'Manchmal beginnt es mit einem Bild,<br>manchmal mit der Frage <span class="serif">„Was wäre, wenn?“</span> — und damit beginnt die Arbeit.',
      fr: 'Parfois, une image,<br>parfois la question <span class="serif">« et si ? »</span> — c’est là que tout commence.'
    },
    'footer-title': {
      en: 'Keep curiosity <em>moving. </em><span>↗</span>',
      zh: '保持好奇，<em>继续创作。</em><span>↗</span>',
      de: 'Neugierig bleiben. <em>Weiter machen.</em><span>↗</span>',
      fr: 'Faire avancer <em>la curiosité.</em><span>↗</span>'
    }
  };

  const originalRichContent = new WeakMap();
  const translateRichContent = (element, language) => {
    const key = element.dataset.i18nHtml;
    const translations = richTranslations[key];
    if (!translations) return;
    if (!originalRichContent.has(element)) originalRichContent.set(element, element.innerHTML);
    element.innerHTML = translations[language] || originalRichContent.get(element);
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
    document.querySelectorAll('[data-i18n-html]').forEach((element) => translateRichContent(element, language));
    document.querySelectorAll('body *:not(script):not(style):not(option)').forEach((element) => {
      const localizedAncestor = element.closest('[data-portfolio-localized]');
      if (localizedAncestor) {
        if (localizedAncestor === element) translateAttributes(element, language);
        return;
      }
      translateAttributes(element, language);
      element.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) replaceTextNode(node, language);
      });
    });
    const selector = document.querySelector('[data-language-select]');
    if (selector) selector.value = language;
    document.title = textFor(originalPageTitle, language) || originalPageTitle;
    window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { language } }));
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
