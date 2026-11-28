import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiEdit2 } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import Avatar from "../components/Avatar";
import { Empty } from "../components/Toolbar";
import { STATUS, countGoals, formatDate, statusClass, winnerOf } from "../utils/helpers";

function Side({ title, club, score, scorers, players }) {
  const goals = Object.entries(countGoals(scorers));
  return (
    <div className="card side-card">
      <span className="muted">{title}</span>
      <Avatar src={club?.logo} name={club?.name || "?"} size={72} square />
      <h3>{club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : "—"}</h3>
      <div className="big-score">{score}</div>
      <ul className="scorers">
        {goals.length === 0 ? <li className="muted">Aucun buteur</li> : goals.map(([pid, n]) => (
          <li key={pid}>⚽ {players.find((p) => p.id === Number(pid))?.name || "?"}{n > 1 ? ` ×${n}` : ""}</li>
        ))}
      </ul>
    </div>
  );
}

export default function MatchDetail() {
  const { id } = useParams();
  const match = useSelector((s) => s.matchs.find((m) => m.id === Number(id)));
  const clubs = useSelector((s) => s.clubs);
  const players = useSelector((s) => s.players);
  const league = useSelector((s) => s.leagues.items.find((l) => l.id === match?.leagueId));

  if (!match) return <Empty>Match introuvable.</Empty>;
  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);
  const upcoming = match.status === STATUS.UPCOMING;
  const w = winnerOf(match, clubs);

  return (
    <>
      <PageHeader
        title={`${home?.name || "?"} vs ${away?.name || "?"}`}
        back={{ to: "/matchs", label: "Matchs" }}
        actions={<Link to={`/matchs/${match.id}/edit`} className="btn btn-secondary"><FiEdit2 /> Modifier</Link>}
      />
      <div className="card info-list">
        <div><span>Club gagnant</span><b>{w ? (w.type === "draw" ? "Match nul" : w.club?.name) : "—"}</b></div>
        <div><span>Championnat</span><b>{league?.name || "—"}</b></div>
        <div><span>Pays</span><b>{league?.country || "—"}</b></div>
        <div><span>Date</span><b>{formatDate(match.date)}</b></div>
        {match.stadium && <div><span>Stade</span><b>{match.stadium}</b></div>}
        <div><span>Durée</span><b>{upcoming ? 0 : match.duration} min</b></div>
        <div><span>Statut</span><b><span className={`badge ${statusClass(match.status)}`}>{match.status}</span></b></div>
      </div>
      <div className="two-col">
        <Side title="Domicile" club={home} score={upcoming ? 0 : match.homeScore ?? 0} scorers={upcoming ? [] : match.homeScorers} players={players} />
        <Side title="Extérieur" club={away} score={upcoming ? 0 : match.awayScore ?? 0} scorers={upcoming ? [] : match.awayScorers} players={players} />
      </div>
    </>
  );
}
