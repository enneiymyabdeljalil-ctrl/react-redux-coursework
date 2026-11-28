import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import EntityForm from "../components/EntityForm";
import { Empty } from "../components/Toolbar";
import { addPlayer, updatePlayer } from "../redux/actions";
import { POSITIONS } from "../utils/helpers";

export default function PlayerForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const player = useSelector((s) => s.players.find((p) => p.id === Number(id)));
  const clubs = useSelector((s) => s.clubs);
  const editing = id !== undefined;

  if (editing && !player) return <Empty>Joueur introuvable.</Empty>;

  const fields = [
    { name: "name", label: "Nom", required: true },
    { name: "age", label: "Âge", type: "number", required: true, min: 14, max: 60 },
    { name: "position", label: "Poste", type: "select", required: true, options: POSITIONS.map((p) => ({ value: p, label: p })) },
    { name: "number", label: "Numéro de maillot", type: "number", required: true, min: 1, max: 99 },
    { name: "country", label: "Pays d’origine", required: true },
    { name: "clubId", label: "Club", type: "select", asNumber: true, required: true, options: clubs.map((c) => ({ value: c.id, label: c.name })) },
    { name: "photo", label: "Photo (URL)", type: "url", full: true, placeholder: "https://…" },
  ];

  return (
    <EntityForm
      title={editing ? "Modifier le joueur" : "Ajouter un joueur"}
      fields={fields}
      initial={player}
      backTo="/players"
      backLabel="Joueurs"
      submitLabel={editing ? "Enregistrer" : "Créer"}
      onSubmit={(v) => {
        dispatch(editing ? updatePlayer({ ...v, id: player.id }) : addPlayer(v));
        navigate("/players");
      }}
    />
  );
}
