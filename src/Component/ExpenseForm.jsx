import { actionAjouter } from '../Redux/ActionsCreators';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

const ExForm = () => {
    const [showme, setShowme] = useState(false);
    const [get, setGet] = useState("");
    const [mont, setMont] = useState("");

    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const exp = {
            titre: get,
            Montant: Number(mont),
        };
        dispatch(actionAjouter(exp));
        setShowme(false);
        setGet("");
        setMont("");
    };

    return (
        <div className="card">
            <h2 className="card-title">Ajouter une Dépense</h2>
            {!showme ? (
                <button className="btn btn-secondary" onClick={() => setShowme(true)}>
                    Ajouter une dépense
                </button>
            ) : (
                <form onSubmit={handleSubmit} className="expense-form">
                    <div className="form-group">
                        <label htmlFor="expense-title">Titre de la dépense</label>
                        <input
                            type="text"
                            id="expense-title"
                            value={get}
                            onChange={(e) => setGet(e.target.value)}
                            placeholder="Ex: Courses, Transport, Loisirs..."
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="expense-amount">Montant (DH)</label>
                        <input
                            type="number"
                            id="expense-amount"
                            value={mont}
                            onChange={(e) => setMont(e.target.value)}
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Ajouter la dépense
                    </button>
                </form>
            )}
        </div>
    );
};
export default ExForm;