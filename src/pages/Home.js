import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiAward, FiShield, FiUsers, FiCalendar } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import MatchCard from "../components/MatchCard";
import { Empty } from "../components/Toolbar";
import { STATUS } from "../utils/helpers";

export default function Home() {
  const leagues = useSelector((s) => s.leagues.items);
  const clubs = useSelector((s) => s.clubs);
  const players = useSelector((s) => s.players);
  const matchs = useSelector((s) => s.matchs);
  const user = useSelector((s) => s.auth.user);

  const upcoming = matchs.filter((m) => m.status === STATUS.UPCOMING).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <section className="hero">
        <div>
          <h1>Bienvenue{user ? `, ${user.prenom}` : ""} 👋</h1>
          <p>Pilotez championnats, clubs, joueurs et matchs de la saison depuis un seul tableau de bord.</p>
        </div>
        <Link to="/addMatch" className="btn btn-light">Programmer un match</Link>
      </section>

      <div className="stat-grid">
        <StatCard icon={<FiAward />} label="Championnats" value={leagues.length} tone="green" />
        <StatCard icon={<FiShield />} label="Clubs" value={clubs.length} tone="blue" />
        <StatCard icon={<FiCalendar />} label="Matchs à venir" value={upcoming.length} tone="amber" />
        <StatCard icon={<FiUsers />} label="Joueurs" value={players.length} tone="violet" />
      </div>

      <PageHeader
        title="Prochains matchs"
        subtitle="Les 5 prochaines rencontres programmées"
        actions={<Link to="/matchs" className="btn btn-secondary btn-sm">Tout voir</Link>}
      />
      {upcoming.length === 0 ? (
        <Empty>Aucun match à venir.</Empty>
      ) : (
        <div className="grid">
          {upcoming.slice(0, 5).map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      )}
    </>
  );
}
