import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiPlus } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import PlayerCard from "../components/PlayerCard";
import { SearchBox, SelectFilter, Empty } from "../components/Toolbar";
import { POSITIONS } from "../utils/helpers";

const sorters = {
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "age-asc": (a, b) => a.age - b.age,
  "age-desc": (a, b) => b.age - a.age,
  "number-asc": (a, b) => a.number - b.number,
};

export default function Players() {
  const players = useSelector((s) => s.players);
  const clubs = useSelector((s) => s.clubs);
  const [q, setQ] = useState("");
  const [clubId, setClubId] = useState("");
  const [position, setPosition] = useState("");
  const [sort, setSort] = useState("name-asc");

  const list = useMemo(
    () =>
      players
        .filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (!clubId || p.clubId === Number(clubId)) && (!position || p.position === position))
        .sort(sorters[sort]),
    [players, q, clubId, position, sort]
  );

  return (
    <>
      <PageHeader
        title="Joueurs"
        badge={players.length}
        subtitle={`${players.length} joueur(s) au total`}
        actions={<Link to="/addplayer" className="btn btn-primary"><FiPlus /> Ajouter un joueur</Link>}
      />
      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Rechercher un joueur…" />
        <SelectFilter value={clubId} onChange={setClubId} allLabel="Tous les clubs" options={clubs.map((c) => ({ value: c.id, label: c.name }))} />
        <SelectFilter value={position} onChange={setPosition} allLabel="Tous les postes" options={POSITIONS.map((p) => ({ value: p, label: p }))} />
        <SelectFilter value={sort} onChange={setSort} options={[
          { value: "name-asc", label: "Nom (A → Z)" }, { value: "name-desc", label: "Nom (Z → A)" },
          { value: "age-asc", label: "Âge (croissant)" }, { value: "age-desc", label: "Âge (décroissant)" },
          { value: "number-asc", label: "Numéro" },
        ]} />
      </div>
      {list.length === 0 ? <Empty /> : (
        <div className="grid">
          {list.map((p) => <PlayerCard key={p.id} player={p} clubName={clubs.find((c) => c.id === p.clubId)?.abbreviation} />)}
        </div>
      )}
    </>
  );
}
