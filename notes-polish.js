const LANGUAGE_KEY = 'lin-zhuona-language';

const notesCopy = {
  en: [
    ['01 / OBSERVE', 'Start with the feedback.', 'Four Seasons began with one question. How can grass, water and snow remember the same contact in their own ways?', 'Follow the contact traces'],
    ['02 / TUNE', 'Let parameters shape the mood.', 'Weather, waterlines and material response become clearer when values are treated as visual decisions.', 'See the atmosphere change'],
    ['03 / INTEGRATE', 'Keep tools close to the experience.', 'Shaders, controls and performance checks matter when they help the player read what the world is doing.', 'Browse real-time studies'],
  ],
  zh: [
    ['01 / 观察', '先抓住反馈。', '《四时回廊》从一个问题开始：草、水和雪，怎样用各自的方式记住同一次触碰？', '看触点留下的痕迹'],
    ['02 / 调整', '让参数决定氛围。', '天气、水线和材质的变化，只有在读得懂时，才真正成为体验的一部分。', '看氛围如何变化'],
    ['03 / 整合', '让工具服务于体验。', '着色器、控制项和性能检查，最后都要回答一个问题：玩家能否看懂世界正在发生什么？', '浏览实时技术研究'],
  ],
  de: [
    ['01 / BEOBACHTEN', 'Mit dem Feedback beginnen.', 'Four Seasons begann mit einer Frage. Wie können Gras, Wasser und Schnee denselben Kontakt auf eigene Weise speichern?', 'Kontaktspuren ansehen'],
    ['02 / ABSTIMMEN', 'Mit Parametern Atmosphäre formen.', 'Wetter, Wasserlinien und Materialreaktionen werden klarer, wenn Werte als visuelle Entscheidungen behandelt werden.', 'Atmosphäre verfolgen'],
    ['03 / INTEGRIEREN', 'Werkzeuge nah am Erlebnis halten.', 'Shader, Steuerung und Performance-Prüfung zählen, wenn sie lesbar machen, was in der Welt passiert.', 'Echtzeitstudien ansehen'],
  ],
  fr: [
    ['01 / OBSERVER', 'Commencer par le retour.', 'Four Seasons est né d’une question. Comment l’herbe, l’eau et la neige peuvent-elles retenir le même contact à leur manière ?', 'Suivre les traces du contact'],
    ['02 / AJUSTER', 'Laisser les paramètres créer l’ambiance.', 'La météo, les lignes d’eau et les matériaux deviennent plus lisibles quand les valeurs deviennent des choix visuels.', 'Voir l’atmosphère évoluer'],
    ['03 / INTÉGRER', 'Garder les outils au service de l’expérience.', 'Les shaders, les contrôles et les tests de performance comptent lorsqu’ils rendent le monde compréhensible.', 'Parcourir les études temps réel'],
  ],
};

function setText(element, value) {
  if (element) element.textContent = value;
}

function polishNotes(language = document.documentElement.dataset.language || 'en') {
  const section = document.querySelector('.making-notes');
  if (!section) return;
  const copy = notesCopy[language] || notesCopy.en;
  section.querySelectorAll('.note-card').forEach((card, index) => {
    const values = copy[index];
    if (!values) return;
    card.dataset.noteIndex = String(index + 1);
    setText(card.querySelector('.note-index'), values[0]);
    setText(card.querySelector('h3'), values[1]);
    setText(card.querySelector('p'), values[2]);
    const link = card.querySelector('a');
    if (link) {
      const arrow = link.querySelector('span');
      link.textContent = '';
      link.append(document.createTextNode(values[3] + ' '));
      if (arrow) link.append(arrow);
      link.setAttribute('aria-label', values[3]);
    }
  });
}

function setEnglishAsDefault() {
  let stored = null;
  try { stored = localStorage.getItem(LANGUAGE_KEY); } catch {}
  if (stored) return;
  try { localStorage.setItem(LANGUAGE_KEY, 'en'); } catch {}
  const picker = document.querySelector('[data-language-select]');
  if (picker && picker.value !== 'en') {
    picker.value = 'en';
    picker.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

if (typeof document !== 'undefined') {
  polishNotes();
  setEnglishAsDefault();
  window.addEventListener('portfolio-language-change', (event) => polishNotes(event.detail?.language));
}
