interface FilterChipsProps<T extends string> {
  label: string;
  options: readonly T[];
  selected: T | null;
  onSelect: (value: T | null) => void;
  // How many items each option would show; options with 0 are hidden.
  counts?: Partial<Record<T, number>>;
  allCount?: number;
}

function FilterChips<T extends string>({ label, options, selected, onSelect, counts, allCount }: FilterChipsProps<T>) {
  const visible = counts ? options.filter(o => (counts[o] ?? 0) > 0 || o === selected) : options;

  return (
    <div className="filter-group" role="group" aria-label={label}>
      <span className="filter-label">{label}</span>
      <div className="filter-chips">
        <button
          type="button"
          className={`filter-chip ${selected === null ? 'active' : ''}`}
          aria-pressed={selected === null}
          onClick={() => onSelect(null)}
        >
          All{allCount !== undefined && <span className="filter-count">{allCount}</span>}
        </button>
        {visible.map(option => (
          <button
            key={option}
            type="button"
            className={`filter-chip ${selected === option ? 'active' : ''}`}
            aria-pressed={selected === option}
            onClick={() => onSelect(selected === option ? null : option)}
          >
            {option}
            {counts && <span className="filter-count">{counts[option] ?? 0}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterChips;
