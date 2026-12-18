import { useId, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { SkillCategory } from '../content/skills';
import { CELL_HEIGHT, CELL_WIDTH, layoutConstellations } from './constellationLayout';

const WIDE_COLUMNS = 5;
const NARROW_COLUMNS = 3;

interface MapProps {
  categories: SkillCategory[];
  columns: number;
  selected: number;
  onSelect: (index: number) => void;
  className: string;
  panelId: string;
}

// One SVG sky. The page draws two (5 and 3 columns) and CSS shows the one
// that suits the screen, so the layout works before any JavaScript runs.
const ConstellationMap = ({ categories, columns, selected, onSelect, className, panelId }: MapProps) => {
  const constellations = layoutConstellations(categories.map(c => Math.min(c.skills.length, 12)), columns);
  const rows = Math.ceil(categories.length / columns);

  const onKey = (event: KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(index);
    }
  };

  return (
    <svg
      className={`constellation-map ${className}`}
      viewBox={`0 0 ${columns * CELL_WIDTH} ${rows * CELL_HEIGHT}`}
      role="group"
      aria-label="Skill constellations. Choose one to list its skills."
    >
      {constellations.map((c, index) => {
        const isSelected = index === selected;
        return (
          <g
            key={categories[index].category}
            className={`constellation ${isSelected ? 'is-selected' : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-controls={panelId}
            aria-label={`${categories[index].category}, ${categories[index].skills.length} skills`}
            onClick={() => onSelect(index)}
            onKeyDown={event => onKey(event, index)}
          >
            {/* A larger invisible area, so the whole cluster is easy to hit. */}
            <rect
              className="constellation-hit"
              x={c.cx - CELL_WIDTH / 2 + 6}
              y={c.cy - CELL_HEIGHT / 2 + 14}
              width={CELL_WIDTH - 12}
              height={CELL_HEIGHT - 12}
              rx={14}
            />
            <path className="constellation-lines" d={c.path} pathLength={1} />
            {c.stars.map((s, i) => (
              <circle key={i} className="constellation-star" cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${(i * 0.37) % 3}s` }} />
            ))}
            <text className="constellation-label" x={c.cx} y={c.cy + 72} textAnchor="middle">
              {categories[index].category}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const SkillConstellation = ({ categories }: { categories: SkillCategory[] }) => {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const category = categories[selected];

  return (
    <div className="skill-constellation">
      <ConstellationMap categories={categories} columns={WIDE_COLUMNS} selected={selected} onSelect={setSelected} className="constellation-wide" panelId={panelId} />
      <ConstellationMap categories={categories} columns={NARROW_COLUMNS} selected={selected} onSelect={setSelected} className="constellation-narrow" panelId={panelId} />

      <div id={panelId} className="constellation-panel" aria-live="polite">
        <h3 className="skill-category-title">
          {category.category}
          <span className="constellation-count">{category.skills.length} skills</span>
        </h3>
        <div className="skills-grid">
          {category.skills.map(skill => (
            <div key={skill} className="skill-tag">{skill}</div>
          ))}
        </div>
      </div>

      <details className="constellation-all">
        <summary>All skills as a list</summary>
        <div className="skills-section">
          {categories.map(c => (
            <div key={c.category} className="skill-category">
              <h3 className="skill-category-title">{c.category}</h3>
              <div className="skills-grid">
                {c.skills.map(skill => (
                  <div key={skill} className="skill-tag">{skill}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
};

export default SkillConstellation;
