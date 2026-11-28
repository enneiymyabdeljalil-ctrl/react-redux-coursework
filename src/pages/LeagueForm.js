import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import EntityForm from "../components/EntityForm";
import { Empty } from "../components/Toolbar";
import { addLeague, updateLeague } from "../redux/actions";

const fields = [
  { name: "name", label: "Nom", required: true },
  { name: "country", label: "Pays", required: true },
  { name: "season", label: "Saison", required: true, placeholder: "ex : 2026-27 English Premier League" },
  { name: "year", label: "Année", type: "number", required: true, min: 1900, max: 2100 },
  { name: "status", label: "Statut", type: "select", required: true, options: [{ value: "active", label: "Actif" }, { value: "suspendu", label: "Suspendu" }] },
];

export default function LeagueForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const league = useSelector((s) => s.leagues.items.find((l) => l.id === Number(id)));
  const editing = id !== undefined;

  if (editing && !league) return <Empty>Championnat introuvable.</Empty>;

  return (
    <EntityForm
      title={editing ? "Modifier le championnat" : "Ajouter un championnat"}
      fields={fields}
      initial={league || { year: new Date().getFullYear(), status: "active" }}
      backTo="/leagues"
      backLabel="Championnats"
      submitLabel={editing ? "Enregistrer" : "Créer"}
      onSubmit={(v) => {
        dispatch(editing ? updateLeague({ ...v, id: league.id }) : addLeague(v));
        navigate("/leagues");
      }}
    />
  );
}
