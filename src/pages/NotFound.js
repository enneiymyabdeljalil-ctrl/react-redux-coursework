import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="empty empty-lg">
      <h1>404</h1>
      <p>Cette page est introuvable.</p>
      <Link to="/" className="btn btn-primary">Retour à l’accueil</Link>
    </div>
  );
}
