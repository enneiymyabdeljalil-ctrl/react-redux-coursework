import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiPlus } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import MatchCard from "../components/MatchCard";
import { SearchBox, SelectFilter, Empty } from "../components/Toolbar";
import { STATUS } from "../utils/helpers";

export default function Matchs() {
  const matchs = useSelector((s) => s.matchs);
  const clubs = useSelector((s) => s.clubs);
  const leagues = useSelector((s) => s.leagues.items);
  const [q, setQ] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("date-asc");

  const list = useMemo(() => {
    const name = (id) => clubs.find((c) => c.id === id)?.name.toLowerCase() || "";
    return matchs
      .filter((m) => (name(m.homeClubId) + " " + name(m.awayClubId)).includes(q.toLowerCase()) && (!leagueId || m.leagueId === Number(leagueId)) && (!status || m.status === status))
      .sort((a, b) => (sort === "date-asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  }, [matchs, clubs, q, leagueId, status, sort]);

  return (
    <>
      <PageHeader
        title="Matchs"
        badge={matchs.length}
        subtitle={`${matchs.length} match(s) au total`}
        actions={<Link to="/addMatch" className="btn btn-primary"><FiPlus /> Ajouter un match</Link>}
      />
      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Rechercher un club…" />
        <SelectFilter value={leagueId} onChange={setLeagueId} allLabel="Tous les championnats" options={leagues.map((l) => ({ value: l.id, label: l.name }))} />
        <SelectFilter value={status} onChange={setStatus} allLabel="Tous les statuts" options={Object.values(STATUS).map((s) => ({ value: s, label: s }))} />
        <SelectFilter value={sort} onChange={setSort} options={[{ value: "date-asc", label: "Date (croissante)" }, { value: "date-desc", label: "Date (décroissante)" }]} />
      </div>
      {list.length === 0 ? <Empty /> : <div className="grid">{list.map((m) => <MatchCard key={m.id} match={m} />)}</div>}
    </>
  );
}
