import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { GiSoccerBall } from "react-icons/gi";
import { FiInfo, FiAward, FiShield, FiCalendar, FiUsers, FiLogOut } from "react-icons/fi";

const links = [
  { to: "/about", label: "À propos", icon: <FiInfo /> },
  { to: "/leagues", label: "Championnats", icon: <FiAward /> },
  { to: "/clubs", label: "Clubs", icon: <FiShield /> },
  { to: "/matchs", label: "Matchs", icon: <FiCalendar /> },
  { to: "/players", label: "Joueurs", icon: <FiUsers /> },
];

export default function Navbar() {
  const user = useSelector((s) => s.auth.user);
  return (
    <header className="navbar">
      <nav className="navbar-inner container" aria-label="Navigation principale">
        <div className="nav-left">
          <Link to="/" className="brand">
            <GiSoccerBall className="brand-icon" />
            <span>FIFA<b>Manager</b></span>
          </Link>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  {l.icon}
                  <span>{l.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="nav-right">
          {user && <span className="nav-user">@{user.username}</span>}
          <Link to="/logout" className="btn btn-outline-light btn-sm">
            <FiLogOut /> <span>Déconnexion</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
