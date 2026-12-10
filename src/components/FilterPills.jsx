// Shared by Home and Gallery so both filters look and behave the same.
function FilterPills({ label, options, active, onChange }) {
  return (
    <div className="pill-row" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === active ? "pill is-active" : "pill"}
          aria-pressed={option === active}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterPills;
