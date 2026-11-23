import { useState } from "react";
import { action } from "../Redux/ActionsCreators";
import { useSelector, useDispatch } from 'react-redux';

const Form = () => {
    const dispatch = useDispatch();
    const budget = useSelector((state) => state.budget.budget);
    const [newf, setNew] = useState("");
    const [show, setShow] = useState(false);
    const onSubmit = (e) => {
        e.preventDefault();
        dispatch(action(Number(newf)));
        setShow(false);
        setNew("");
    };
    return (
        <div className="card">
            <h2 className="card-title">Gestion du Budget</h2>
            <div className="budget-display">
                Budget actuel: {budget} DH
            </div>
            {!show ? (
                <button className="btn btn-toggle" onClick={() => setShow(true)}>
                    Modifier le budget
                </button>
            ) : (
                <form onSubmit={onSubmit} className="budget-form">
                    <div className="form-group">
                        <label htmlFor="budget-input">Nouveau budget (DH)</label>
                        <input
                            type="number"
                            id="budget-input"
                            value={newf}
                            onChange={(e) => setNew(e.target.value)}
                            placeholder="Entrez votre budget"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Mise à jour
                    </button>
                </form>
            )}
        </div>
    );
};
export default Form;