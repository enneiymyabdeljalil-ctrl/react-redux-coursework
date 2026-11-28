export const STATUS = { UPCOMING: "À venir", LIVE: "En cours", DONE: "Terminé" };
export const POSITIONS = ["Gardien", "Défenseur", "Milieu", "Attaquant"];

export const nextId = (list) => list.reduce((m, x) => Math.max(m, x.id), 0) + 1;

export const initials = (name = "?") =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export const formatDate = (d) => {
  if (!d) return "—";
  const hasTime = d.includes("T");
  return new Date(d).toLocaleString("fr-FR", {
    dateStyle: "medium",
    ...(hasTime ? { timeStyle: "short" } : {}),
  });
};

export const statusClass = (s) =>
  s === STATUS.DONE ? "badge-success" : s === STATUS.LIVE ? "badge-warning" : "badge-info";

export const winnerOf = (match, clubs) => {
  if (match.status !== STATUS.DONE || match.homeScore == null || match.awayScore == null) return null;
  if (match.homeScore === match.awayScore) return { type: "draw" };
  const id = match.homeScore > match.awayScore ? match.homeClubId : match.awayClubId;
  return { type: "win", club: clubs.find((c) => c.id === id) };
};

export const playerStats = (player, matchs) => ({
  played: matchs.filter(
    (m) => m.status === STATUS.DONE && (m.homeClubId === player.clubId || m.awayClubId === player.clubId)
  ).length,
  goals: matchs.reduce(
    (s, m) => s + [...(m.homeScorers || []), ...(m.awayScorers || [])].filter((id) => id === player.id).length,
    0
  ),
});

export const clubStats = (club, players, matchs) => {
  const played = matchs.filter(
    (m) => m.status === STATUS.DONE && (m.homeClubId === club.id || m.awayClubId === club.id)
  );
  const won = played.filter((m) =>
    m.homeClubId === club.id ? m.homeScore > m.awayScore : m.awayScore > m.homeScore
  ).length;
  return { players: players.filter((p) => p.clubId === club.id).length, played: played.length, won };
};

export const countGoals = (ids = []) =>
  ids.reduce((acc, id) => ({ ...acc, [id]: (acc[id] || 0) + 1 }), {});
