import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageHeader from "../components/PageHeader";
import Field from "../components/Field";
import { Empty } from "../components/Toolbar";
import { addMatch, updateMatch } from "../redux/actions";
import { STATUS, countGoals } from "../utils/helpers";

const blank = {
  leagueId: "", homeClubId: "", awayClubId: "", date: "", stadium: "",
  status: STATUS.UPCOMING, homeScore: "", awayScore: "", duration: 0,
  homeScorers: [], awayScorers: [],
};

export default function MatchForm() {
  const { id } = useParams();
  const match = useSelector((s) => s.matchs.find((m) => m.id === Number(id)));
  const editing = id !== undefined;
  if (editing && !match) return <Empty>Match introuvable.</Empty>;
  return <Form match={match} editing={editing} />;
}

function Form({ match, editing }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const leagues = useSelector((s) => s.leagues.items);
  const clubs = useSelector((s) => s.clubs);
  const players = useSelector((s) => s.players);

  const [v, setV] = useState({ ...blank, ...match, homeScore: match?.homeScore ?? "", awayScore: match?.awayScore ?? "" });
  const [goals, setGoals] = useState(countGoals([...(match?.homeScorers || []), ...(match?.awayScorers || [])]));
  const [errors, setErrors] = useState({});

  const set = (e) => setV((s) => ({ ...s, [e.target.name]: e.target.value }));
  const setLeague = (e) => setV((s) => ({ ...s, leagueId: e.target.value, homeClubId: "", awayClubId: "" }));

  const leagueClubs = clubs.filter((c) => c.leagueId === Number(v.leagueId));
  const squad = (clubId) => players.filter((p) => p.clubId === Number(clubId));
  const finished = v.status !== STATUS.UPCOMING;
  const sumGoals = (clubId) => squad(clubId).reduce((s, p) => s + (goals[p.id] || 0), 0);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!v.leagueId) errs.leagueId = "Champ obligatoire";
    if (!v.homeClubId) errs.homeClubId = "Champ obligatoire";
    if (!v.awayClubId) errs.awayClubId = "Champ obligatoire";
    if (v.homeClubId && v.homeClubId === v.awayClubId) errs.awayClubId = "Les deux clubs doivent être différents";
    if (!v.date) errs.date = "Champ obligatoire";
    if (editing && finished) {
      if (Number(v.homeScore || 0) < sumGoals(v.homeClubId)) errs.homeScore = "Moins que le total des buts saisis";
      if (Number(v.awayScore || 0) < sumGoals(v.awayClubId)) errs.awayScore = "Moins que le total des buts saisis";
      if (Number(v.duration) < 0) errs.duration = "Valeur invalide";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const expand = (clubId) => squad(clubId).flatMap((p) => Array(goals[p.id] || 0).fill(p.id));
    const payload = {
      leagueId: Number(v.leagueId),
      homeClubId: Number(v.homeClubId),
      awayClubId: Number(v.awayClubId),
      date: v.date,
      stadium: v.stadium.trim(),
      status: v.status,
      homeScore: finished ? Number(v.homeScore || 0) : null,
      awayScore: finished ? Number(v.awayScore || 0) : null,
      duration: finished ? Number(v.duration || 0) : 0,
      homeScorers: finished ? expand(v.homeClubId) : [],
      awayScorers: finished ? expand(v.awayClubId) : [],
    };
    dispatch(editing ? updateMatch({ ...payload, id: match.id }) : addMatch(payload));
    navigate("/matchs");
  };

  const clubOptions = (excludeId) =>
    leagueClubs.filter((c) => String(c.id) !== String(excludeId)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>);

  const scorerInputs = (clubId, label) => (
    <div className="scorer-box">
      <h4>{label}</h4>
      {squad(clubId).length === 0 ? <p className="muted">Aucun joueur dans ce club.</p> : squad(clubId).map((p) => (
        <label key={p.id} className="scorer-row">
          <span>#{p.number} {p.name}</span>
          <input type="number" min="0" value={goals[p.id] || 0} onChange={(e) => setGoals((g) => ({ ...g, [p.id]: Math.max(0, Number(e.target.value)) }))} />
        </label>
      ))}
    </div>
  );

  return (
    <>
      <PageHeader title={editing ? "Modifier le match" : "Ajouter un match"} back={{ to: "/matchs", label: "Matchs" }} />
      <form className="card form-card" onSubmit={submit} noValidate>
        <div className="form-grid">
          <Field label="Championnat *" error={errors.leagueId} full>
            <select name="leagueId" value={v.leagueId} onChange={setLeague}>
              <option value="">Sélectionner…</option>
              {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </Field>
          <Field label="Club à domicile *" error={errors.homeClubId}>
            <select name="homeClubId" value={v.homeClubId} onChange={set} disabled={!v.leagueId}>
              <option value="">{v.leagueId ? "Sélectionner…" : "Choisir d’abord un championnat"}</option>
              {clubOptions(v.awayClubId)}
            </select>
          </Field>
          <Field label="Club à l’extérieur *" error={errors.awayClubId}>
            <select name="awayClubId" value={v.awayClubId} onChange={set} disabled={!v.leagueId}>
              <option value="">{v.leagueId ? "Sélectionner…" : "Choisir d’abord un championnat"}</option>
              {clubOptions(v.homeClubId)}
            </select>
          </Field>
          <Field label="Date et heure *" error={errors.date}>
            <input type="datetime-local" name="date" value={v.date} onChange={set} />
          </Field>
          <Field label="Stade">
            <input name="stadium" value={v.stadium} onChange={set} />
          </Field>
          <Field label="Statut">
            {editing ? (
              <select name="status" value={v.status} onChange={set}>
                {Object.values(STATUS).map((s) => <option key={s}>{s}</option>)}
              </select>
            ) : (
              <input value={STATUS.UPCOMING} disabled />
            )}
          </Field>

          {editing && finished && (
            <>
              <Field label="Score domicile" error={errors.homeScore}>
                <input type="number" min="0" name="homeScore" value={v.homeScore} onChange={set} />
              </Field>
              <Field label="Score extérieur" error={errors.awayScore}>
                <input type="number" min="0" name="awayScore" value={v.awayScore} onChange={set} />
              </Field>
              <Field label="Durée jouée (minutes)" error={errors.duration} full>
                <input type="number" min="0" max="150" name="duration" value={v.duration} onChange={set} />
              </Field>
              <div className="field-full two-col">
                {scorerInputs(v.homeClubId, "Buteurs — domicile")}
                {scorerInputs(v.awayClubId, "Buteurs — extérieur")}
              </div>
            </>
          )}
        </div>
        <div className="form-actions">
          <Link to="/matchs" className="btn btn-secondary">Annuler</Link>
          <button type="submit" className="btn btn-primary">{editing ? "Enregistrer" : "Créer"}</button>
        </div>
      </form>
    </>
  );
}
