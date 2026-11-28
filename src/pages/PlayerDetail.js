import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiFlag, FiTarget, FiEdit2 } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import Avatar from "../components/Avatar";
import { Empty } from "../components/Toolbar";
import { playerStats } from "../utils/helpers";

export default function PlayerDetail() {
  const { id } = useParams();
  const player = useSelector((s) => s.players.find((p) => p.id === Number(id)));
  const club = useSelector((s) => s.clubs.find((c) => c.id === player?.clubId));
  const matchs = useSelector((s) => s.matchs);

  if (!player) return <Empty>Joueur introuvable.</Empty>;
  const st = playerStats(player, matchs);

  return (
    <>
      <PageHeader
        title={player.name}
        back={{ to: "/players", label: "Joueurs" }}
        actions={<Link to={`/players/${player.id}/edit`} className="btn btn-secondary"><FiEdit2 /> Modifier</Link>}
      />
      <div className="stat-grid stat-grid-3">
        <StatCard icon={<FiFlag />} label="Matchs joués" value={st.played} tone="blue" />
        <StatCard icon={<FiTarget />} label="Buts" value={st.goals} tone="green" />
      </div>
      <div className="card detail-hero">
        <Avatar src={player.photo} name={player.name} size={120} />
        <div className="info-list info-list-flat">
          <div><span>Nom</span><b>{player.name}</b></div>
          <div><span>Pays d’origine</span><b>{player.country || "—"}</b></div>
          <div><span>Club</span><b>{club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : "—"}</b></div>
          <div><span>Position</span><b>{player.position}</b></div>
          <div><span>Numéro</span><b>#{player.number}</b></div>
          <div><span>Âge</span><b>{player.age} ans</b></div>
        </div>
      </div>
    </>
  );
}
