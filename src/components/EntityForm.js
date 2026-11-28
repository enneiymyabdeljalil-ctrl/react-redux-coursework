import { useState } from "react";
import { Link } from "react-router-dom";
import Field from "./Field";
import PageHeader from "./PageHeader";

/**
 * Formulaire générique (création / modification).
 * fields: [{ name, label, type, options, required, min, max, asNumber, full, placeholder }]
 */
export default function EntityForm({ title, subtitle, fields, initial, onSubmit, backTo, backLabel, submitLabel }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, initial?.[f.name] ?? ""]))
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    fields.forEach((f) => {
      const v = String(values[f.name] ?? "").trim();
      if (f.required && !v) errs[f.name] = "Champ obligatoire";
      else if (v && f.type === "number") {
        const n = Number(v);
        if (Number.isNaN(n) || (f.min !== undefined && n < f.min) || (f.max !== undefined && n > f.max))
          errs[f.name] = `Valeur invalide${f.min !== undefined ? ` (min ${f.min}${f.max !== undefined ? `, max ${f.max}` : ""})` : ""}`;
      }
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const out = {};
    fields.forEach((f) => {
      const v = values[f.name];
      out[f.name] = (f.type === "number" || f.asNumber) && v !== "" ? Number(v) : typeof v === "string" ? v.trim() : v;
    });
    onSubmit(out);
  };

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} back={{ to: backTo, label: backLabel }} />
      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {fields.map((f) => (
            <Field key={f.name} label={f.label + (f.required ? " *" : "")} error={errors[f.name]} full={f.full}>
              {f.type === "select" ? (
                <select name={f.name} value={values[f.name]} onChange={handleChange}>
                  <option value="">Sélectionner…</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  name={f.name}
                  type={f.type || "text"}
                  value={values[f.name]}
                  onChange={handleChange}
                  min={f.min}
                  max={f.max}
                  placeholder={f.placeholder}
                />
              )}
            </Field>
          ))}
        </div>
        <div className="form-actions">
          <Link to={backTo} className="btn btn-secondary">Annuler</Link>
          <button type="submit" className="btn btn-primary">{submitLabel}</button>
        </div>
      </form>
    </>
  );
}
