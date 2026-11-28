import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiCalendar, FiShield, FiEdit2 } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import Avatar from "../components/Avatar";
import { Empty } from "../components/Toolbar";

export default function LeagueDetail() {
  const { id } = useParams();
  const league = useSelector((s) => s.leagues.items.find((l) => l.id === Number(id)));
  const clubs = useSelector((s) => s.clubs.filter((c) => c.leagueId === Number(id)));
  const matchsCount = useSelector((s) => s.matchs.filter((m) => m.leagueId === Number(id)).length);

  if (!league) return <Empty>Championnat introuvable.</Empty>;

  return (
    <>
      <PageHeader
        title={league.name}
        back={{ to: "/leagues", label: "Championnats" }}
        actions={<Link to={`/leagues/${league.id}/edit`} className="btn btn-secondary"><FiEdit2 /> Modifier</Link>}
      />
      <div className="stat-grid stat-grid-3">
        <StatCard icon={<FiCalendar />} label="Matchs" value={matchsCount} tone="amber" />
        <StatCard icon={<FiShield />} label="Clubs" value={clubs.length} tone="blue" />
      </div>
      <div className="card info-list">
        <div><span>Nom du championnat</span><b>{league.name}</b></div>
        <div><span>Pays</span><b>{league.country}</b></div>
        <div><span>Saison</span><b>{league.season}</b></div>
        <div><span>Année</span><b>{league.year}</b></div>
        <div><span>Statut</span><b>{league.status === "active" ? "Actif" : "Suspendu"}</b></div>
      </div>
      {clubs.length > 0 && (
        <>
          <h2 className="section-title">Clubs du championnat</h2>
          <div className="chips">
            {clubs.map((c) => (
              <Link key={c.id} to={`/clubs/${c.id}`} className="chip"><Avatar src={c.logo} name={c.name} size={24} square /> {c.name}</Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
