import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiCalendar, FiEdit2, FiEye, FiMapPin } from "react-icons/fi";
import Avatar from "./Avatar";
import { STATUS, formatDate, statusClass } from "../utils/helpers";

const Team = ({ club }) => (
  <div className="team">
    <Avatar src={club?.logo} name={club?.name || "?"} size={48} square />
    <span className="team-name">{club?.name || "—"}</span>
  </div>
);

export default function MatchCard({ match, compact = false }) {
  const clubs = useSelector((s) => s.clubs);
  const leagues = useSelector((s) => s.leagues.items);
  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);
  const league = leagues.find((l) => l.id === match.leagueId);
  const played = match.status !== STATUS.UPCOMING;

  return (
    <article className="card match-card">
      <div className="match-meta">
        <span className="muted">{league?.name || "—"}</span>
        <span className={`badge ${statusClass(match.status)}`}>{match.status}</span>
      </div>
      <div className="match-teams">
        <Team club={home} />
        <div className="match-score">{played ? `${match.homeScore ?? 0} - ${match.awayScore ?? 0}` : "VS"}</div>
        <Team club={away} />
      </div>
      <div className="match-info">
        <span><FiCalendar /> {formatDate(match.date)}</span>
        {match.stadium && <span><FiMapPin /> {match.stadium}</span>}
      </div>
      {!compact && (
        <div className="card-actions">
          <Link to={`/matchs/${match.id}/edit`} className="btn btn-secondary btn-sm"><FiEdit2 /> Modifier</Link>
          <Link to={`/matchs/${match.id}`} className="btn btn-primary btn-sm"><FiEye /> Détail</Link>
        </div>
      )}
    </article>
  );
}
