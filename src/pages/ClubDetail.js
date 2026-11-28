import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiUsers, FiFlag, FiAward, FiEdit2 } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import Avatar from "../components/Avatar";
import PlayerCard from "../components/PlayerCard";
import { Empty } from "../components/Toolbar";
import { clubStats } from "../utils/helpers";

export default function ClubDetail() {
  const { id } = useParams();
  const club = useSelector((s) => s.clubs.find((c) => c.id === Number(id)));
  const players = useSelector((s) => s.players);
  const matchs = useSelector((s) => s.matchs);
  const league = useSelector((s) => s.leagues.items.find((l) => l.id === club?.leagueId));

  if (!club) return <Empty>Club introuvable.</Empty>;
  const st = clubStats(club, players, matchs);
  const squad = players.filter((p) => p.clubId === club.id);

  return (
    <>
      <PageHeader
        title={club.name}
        back={{ to: "/clubs", label: "Clubs" }}
        actions={<Link to={`/clubs/${club.id}/edit`} className="btn btn-secondary"><FiEdit2 /> Modifier</Link>}
      />
      <div className="stat-grid stat-grid-3">
        <StatCard icon={<FiUsers />} label="Joueurs" value={st.players} tone="violet" />
        <StatCard icon={<FiFlag />} label="Matchs joués" value={st.played} tone="blue" />
        <StatCard icon={<FiAward />} label="Matchs gagnés" value={st.won} tone="green" />
      </div>
      <div className="card detail-hero">
        <Avatar src={club.logo} name={club.name} size={110} square />
        <div className="info-list info-list-flat">
          <div><span>Nom</span><b>{club.name} <small className="muted">({club.abbreviation})</small></b></div>
          <div><span>Pays</span><b>{club.country}</b></div>
          <div><span>Ville</span><b>{club.city}</b></div>
          <div><span>Championnat</span><b>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : "—"}</b></div>
        </div>
      </div>
      <h2 className="section-title">Effectif</h2>
      {squad.length === 0 ? <Empty>Aucun joueur dans ce club.</Empty> : (
        <div className="grid">{squad.map((p) => <PlayerCard key={p.id} player={p} />)}</div>
      )}
    </>
  );
}
