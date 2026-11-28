import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GiSoccerBall } from "react-icons/gi";
import { login, clearAuthError } from "../redux/actions";
import Field from "../components/Field";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ username: "", password: "" });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dispatch(login(form.username.trim(), form.password))) navigate("/");
  };

  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <GiSoccerBall className="auth-logo" />
        <h2>FIFA<b>Manager</b></h2>
        <p>Championnats, clubs, joueurs et matchs — tout au même endroit.</p>
      </aside>
      <main className="auth-main">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h1>Connexion</h1>
          <p className="muted">Heureux de vous revoir. Identifiez-vous pour continuer.</p>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <Field label="Nom utilisateur">
            <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} autoComplete="username" required />
          </Field>
          <Field label="Mot de passe">
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" required />
          </Field>
          <button className="btn btn-primary btn-block" type="submit">Se connecter</button>
          <p className="auth-link"><Link to="/register">Si vous n’êtes pas inscrit, inscrivez-vous maintenant !!!</Link></p>
        </form>
      </main>
    </div>
  );
}
