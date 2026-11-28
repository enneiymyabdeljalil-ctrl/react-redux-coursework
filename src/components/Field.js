export default function Field({ label, error, full, children }) {
  return (
    <div className={"field" + (full ? " field-full" : "") + (error ? " has-error" : "")}>
      <label>
        <span className="field-label">{label}</span>
        {children}
      </label>
      {error && <small className="field-error">{error}</small>}
    </div>
  );
}
