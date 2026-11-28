import { Link } from "react-router-dom";
import { FiEdit2, FiEye } from "react-icons/fi";
import Avatar from "./Avatar";

export default function PlayerCard({ player, clubName }) {
  return (
    <article className="card player-card">
      <div className="jersey">#{player.number}</div>
      <Avatar src={player.photo} name={player.name} size={84} />
      <h3>{player.name}</h3>
      <p className="muted">{player.position}{clubName ? ` · ${clubName}` : ""}</p>
      <div className="card-actions">
        <Link to={`/players/${player.id}/edit`} className="btn btn-secondary btn-sm"><FiEdit2 /> Modifier</Link>
        <Link to={`/players/${player.id}`} className="btn btn-primary btn-sm"><FiEye /> Détail</Link>
      </div>
    </article>
  );
}
