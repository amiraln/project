import { createElement } from 'react';
import { TEXT } from './ParentsDevelopment.content';
import './ParentsDevelopment.css';

// Иконки областей 24×24: [тег, атрибуты]. Обводка и толщина задаются в CSS (.pd-icon).
const ICONS = {
  physical: [
    ['circle', { cx: 12, cy: 12, r: 9 }],
    ['path', { d: 'M3.5 9.5c4 1.5 13 1.5 17 0' }],
    ['path', { d: 'M3.5 14.5c4-1.5 13-1.5 17 0' }],
    ['path', { d: 'M12 3c-3 3-3 15 0 18' }],
  ],
  speech: [
    ['path', { d: 'M4 5h16v11H9l-5 4z' }],
    ['path', { d: 'M8 9.5h8' }],
    ['path', { d: 'M8 12.5h5' }],
  ],
  cognitive: [
    ['circle', { cx: 7, cy: 7, r: 3.5 }],
    ['rect', { x: 13.5, y: 3.5, width: 7, height: 7, rx: 1 }],
    ['path', { d: 'M12 13.5l4.5 7.5h-9z' }],
  ],
  creative: [
    ['path', { d: 'M16.5 3.5l4 4L9 19H5v-4z' }],
    ['path', { d: 'M14 6l4 4' }],
  ],
  social: [
    ['circle', { cx: 8, cy: 7, r: 3 }],
    ['circle', { cx: 16.5, cy: 8, r: 2.5 }],
    ['path', { d: 'M2.5 20c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6' }],
    ['path', { d: 'M14 14.5c.8-.4 1.6-.5 2.5-.5 2.8 0 5 2.2 5 5.5' }],
  ],
  heart: [
    ['path', { d: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z' }],
  ],
  chevron: [['path', { d: 'M6 9l6 6 6-6' }]],
};

function Icon({ name }) {
  return (
    <svg className="pd-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ICONS[name].map(([tag, attrs], i) => createElement(tag, { key: i, ...attrs }))}
    </svg>
  );
}

// lang: 'ru' | 'kk' — текущий язык сайта.
// headingLevel: уровень заголовка блока (2 — на странице «Родителям», 3 — внутри раздела на главной); у областей — на один ниже.
// collapsed: области свёрнуты (на главной), посетитель раскрывает нужную; на отдельной странице всё раскрыто.
export default function ParentsDevelopment({ lang = 'ru', headingLevel = 2, collapsed = false }) {
  const t = TEXT[lang] ?? TEXT.ru;
  const H = `h${headingLevel}`;
  const AreaH = `h${headingLevel + 1}`;

  return (
    <section className="pd" lang={lang === 'kk' ? 'kk' : 'ru'} aria-labelledby="pd-title">
      <header className="pd-hero">
        <p className="pd-eyebrow">{t.eyebrow}</p>
        <H id="pd-title" className="pd-hero__title">{t.title}</H>
        <p className="pd-hero__lead">{t.lead}</p>
      </header>

      <div className="pd-areas">
        {t.areas.map((area) => (
          <details className={`pd-area pd-area--${area.id}`} key={area.id} open={!collapsed}>
            <summary className="pd-area__head">
              <span className="pd-area__icon"><Icon name={area.id} /></span>
              <AreaH className="pd-area__title">{area.title}</AreaH>
              <span className="pd-area__chevron"><Icon name="chevron" /></span>
            </summary>
            <ul className="pd-list">
              {area.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </details>
        ))}

        <aside className="pd-note" aria-labelledby="pd-note-title">
          <span className="pd-note__icon"><Icon name="heart" /></span>
          <AreaH id="pd-note-title" className="pd-note__title">{t.noteTitle}</AreaH>
          {t.noteText.map((p, i) => <p className="pd-note__text" key={i}>{p}</p>)}
        </aside>
      </div>

      <p className="pd-source">{t.source}</p>
    </section>
  );
}
