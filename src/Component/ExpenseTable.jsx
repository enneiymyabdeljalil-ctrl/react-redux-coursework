import { actionSup } from '../Redux/ActionsCreators';
import { useSelector, useDispatch } from 'react-redux';

const TableForm = () => {
    const dispatch = useDispatch();
    const tab = useSelector((state) => state.expenses.expenses);

    if (tab.length === 0) {
        return (
            <div className="card">
                <h2 className="card-title">Liste des Dépenses</h2>
                <div className="empty-state">
                    <p>Aucune dépense enregistrée pour le moment.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="card-title">Liste des Dépenses</h2>
            <table className="expense-table">
                <thead>
                    <tr>
                        <th>Titre</th>
                        <th>Montant</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tab.map((item, index) => (
                        <tr key={index}>
                            <td className="expense-title">{item.titre}</td>
                            <td className="expense-amount">{item.Montant} DH</td>
                            <td>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => dispatch(actionSup(index))}
                                >
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default TableForm;