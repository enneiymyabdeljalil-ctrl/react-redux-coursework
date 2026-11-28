import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import EntityForm from "../components/EntityForm";
import { Empty } from "../components/Toolbar";
import { addClub, updateClub } from "../redux/actions";

export default function ClubForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const club = useSelector((s) => s.clubs.find((c) => c.id === Number(id)));
  const leagues = useSelector((s) => s.leagues.items);
  const editing = id !== undefined;

  if (editing && !club) return <Empty>Club introuvable.</Empty>;

  const fields = [
    { name: "name", label: "Nom", required: true },
    { name: "abbreviation", label: "Abréviation", required: true, placeholder: "ex : MCI" },
    { name: "country", label: "Pays", required: true },
    { name: "city", label: "Ville", required: true },
    { name: "leagueId", label: "Championnat", type: "select", asNumber: true, required: true, options: leagues.map((l) => ({ value: l.id, label: l.name })) },
    { name: "logo", label: "Logo (URL)", type: "url", placeholder: "https://…" },
  ];

  return (
    <EntityForm
      title={editing ? "Modifier le club" : "Ajouter un club"}
      fields={fields}
      initial={club}
      backTo="/clubs"
      backLabel="Clubs"
      submitLabel={editing ? "Enregistrer" : "Créer"}
      onSubmit={(v) => {
        dispatch(editing ? updateClub({ ...v, id: club.id }) : addClub(v));
        navigate("/clubs");
      }}
    />
  );
}
