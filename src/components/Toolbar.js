import { FiSearch } from "react-icons/fi";

export function SearchBox({ value, onChange, placeholder = "Rechercher…" }) {
  return (
    <label className="search-box">
      <FiSearch />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}

/** Filtre : si allLabel est fourni, une option vide « Tous » est ajoutée. */
export function SelectFilter({ value, onChange, options, allLabel, label }) {
  return (
    <label className="select-filter">
      {label && <span>{label}</span>}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {allLabel && <option value="">{allLabel}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

export const Empty = ({ children = "Aucun résultat." }) => <div className="empty">{children}</div>;
