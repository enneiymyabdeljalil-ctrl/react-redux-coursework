import { useSelector } from "react-redux";

const SummaryCard = () => {
    const expenses = useSelector(state => state.expenses.expenses);

    if (expenses.length === 0) {
        return (
            <div className="card">
                <h2 className="card-title">Résumé des Dépenses</h2>
                <div className="empty-state">
                    <p>Aucune dépense à afficher.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="card-title">Résumé des Dépenses</h2>
            <div className="summary-cards">
                {expenses.map((item, index) => (
                    <div key={index} className="summary-card">
                        <h3>{item.titre}</h3>
                        <p>{item.Montant} DH</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default SummaryCard;