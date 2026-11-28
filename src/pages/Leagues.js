import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiPlus, FiEdit2, FiEye, FiGlobe, FiCalendar } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import { SearchBox, SelectFilter, Empty } from "../components/Toolbar";

const sorters = {
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "year-desc": (a, b) => b.year - a.year,
  "year-asc": (a, b) => a.year - b.year,
};

export default function Leagues() {
  const { items, loading, error } = useSelector((s) => s.leagues);
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("name-asc");

  const countries = [...new Set(items.map((l) => l.country))];
  const list = useMemo(
    () =>
      items
        .filter((l) => l.name.toLowerCase().includes(q.toLowerCase()) && (!country || l.country === country) && (!status || l.status === status))
        .sort(sorters[sort]),
    [items, q, country, status, sort]
  );

  return (
    <>
      <PageHeader
        title="Championnats"
        badge={items.length}
        subtitle={`${items.length} championnat(s) au total`}
        actions={<Link to="/addLeague" className="btn btn-primary"><FiPlus /> Ajouter un championnat</Link>}
      />
      {error && <div className="alert alert-info">API indisponible ({error}) : données locales utilisées.</div>}
      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Rechercher un championnat…" />
        <SelectFilter value={country} onChange={setCountry} allLabel="Tous les pays" options={countries.map((c) => ({ value: c, label: c }))} />
        <SelectFilter value={status} onChange={setStatus} allLabel="Tous les statuts" options={[{ value: "active", label: "Actif" }, { value: "suspendu", label: "Suspendu" }]} />
        <SelectFilter value={sort} onChange={setSort} options={[
          { value: "name-asc", label: "Nom (A → Z)" }, { value: "name-desc", label: "Nom (Z → A)" },
          { value: "year-desc", label: "Année (récent)" }, { value: "year-asc", label: "Année (ancien)" },
        ]} />
      </div>
      {loading ? (
        <div className="spinner" aria-label="Chargement" />
      ) : list.length === 0 ? (
        <Empty />
      ) : (
        <div className="grid">
          {list.map((l) => (
            <article key={l.id} className="card league-card">
              <div className="league-top">
                <h3>{l.name}</h3>
                <span className={`badge ${l.status === "active" ? "badge-success" : "badge-danger"}`}>{l.status === "active" ? "Actif" : "Suspendu"}</span>
              </div>
              <p className="meta"><FiGlobe /> {l.country}</p>
              <p className="meta"><FiCalendar /> {l.season}</p>
              <div className="card-actions">
                <Link to={`/leagues/${l.id}/edit`} className="btn btn-secondary btn-sm"><FiEdit2 /> Modifier</Link>
                <Link to={`/leagues/${l.id}`} className="btn btn-primary btn-sm"><FiEye /> Détail</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
