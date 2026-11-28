import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiPlus, FiEdit2, FiEye } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import Avatar from "../components/Avatar";
import { SearchBox, SelectFilter, Empty } from "../components/Toolbar";

export default function Clubs() {
  const clubs = useSelector((s) => s.clubs);
  const leagues = useSelector((s) => s.leagues.items);
  const players = useSelector((s) => s.players);
  const [q, setQ] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [minPlayers, setMinPlayers] = useState("");
  const [sort, setSort] = useState("name-asc");

  const count = (c) => players.filter((p) => p.clubId === c.id).length;

  const list = useMemo(() => {
    const sorters = {
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
      "players-desc": (a, b) => count(b) - count(a),
      "players-asc": (a, b) => count(a) - count(b),
    };
    return clubs
      .filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) && (!leagueId || c.leagueId === Number(leagueId)) && (minPlayers === "" || count(c) >= Number(minPlayers)))
      .sort(sorters[sort]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clubs, players, q, leagueId, minPlayers, sort]);

  return (
    <>
      <PageHeader
        title="Clubs"
        badge={clubs.length}
        subtitle={`${clubs.length} club(s) au total`}
        actions={<Link to="/addclub" className="btn btn-primary"><FiPlus /> Ajouter un club</Link>}
      />
      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Rechercher un club…" />
        <SelectFilter value={leagueId} onChange={setLeagueId} allLabel="Tous les championnats" options={leagues.map((l) => ({ value: l.id, label: l.name }))} />
        <label className="select-filter">
          <span>Joueurs ≥</span>
          <input type="number" min="0" value={minPlayers} onChange={(e) => setMinPlayers(e.target.value)} placeholder="0" />
        </label>
        <SelectFilter value={sort} onChange={setSort} options={[
          { value: "name-asc", label: "Nom (A → Z)" }, { value: "name-desc", label: "Nom (Z → A)" },
          { value: "players-desc", label: "Joueurs (+)" }, { value: "players-asc", label: "Joueurs (−)" },
        ]} />
      </div>
      {list.length === 0 ? (
        <Empty />
      ) : (
        <div className="grid">
          {list.map((c) => (
            <article key={c.id} className="card club-card">
              <Avatar src={c.logo} name={c.name} size={84} square />
              <h3>{c.name}</h3>
              <p className="muted">{count(c)} joueur(s)</p>
              <div className="card-actions">
                <Link to={`/clubs/${c.id}/edit`} className="btn btn-secondary btn-sm"><FiEdit2 /> Modifier</Link>
                <Link to={`/clubs/${c.id}`} className="btn btn-primary btn-sm"><FiEye /> Détail</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
