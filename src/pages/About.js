import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <>
      <PageHeader title="À propos" subtitle="FIFA Manager – gestion de la saison" />
      <div className="card prose">
        <p>
          <b>FIFA Manager</b> est une application web destinée aux administrateurs d’une fédération de football.
          Elle centralise la gestion des championnats, des clubs qui y participent, de leurs effectifs et des
          matchs organisés durant la saison.
        </p>
        <p>
          Chaque championnat possède un nom, un pays et une saison ; chaque club un nom, une ville, un logo et un
          effectif de joueurs ; chaque joueur un nom, un âge, un poste et un numéro de maillot. Les administrateurs
          peuvent programmer un match, choisir les deux équipes, définir la date et le stade, puis enregistrer le
          score une fois la rencontre terminée.
        </p>
        <p className="muted">
          Développée avec React 18 et Redux (combineReducers, redux-thunk, middleware personnalisé), React Router et
          React Icons. Toutes les données sont stockées dans le store Redux côté client.
        </p>
      </div>
    </>
  );
}
