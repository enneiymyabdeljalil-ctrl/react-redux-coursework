import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GiSoccerBall } from "react-icons/gi";
import { register } from "../redux/actions";
import Field from "../components/Field";

const empty = { nom: "", prenom: "", username: "", email: "", password: "", confirm: "" };

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    Object.entries(form).forEach(([k, v]) => { if (!v.trim()) errs[k] = "Champ obligatoire"; });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Email invalide";
    if (form.password && form.password.length < 6) errs.password = "6 caractères minimum";
    if (form.password !== form.confirm) errs.confirm = "Les mots de passe ne correspondent pas";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const { confirm, ...user } = form;
    const res = dispatch(register({ ...user, username: user.username.trim() }));
    if (!res.ok) return setErrors({ username: res.error });
    navigate("/login");
  };

  const inp = (name, type = "text", auto) => (
    <input name={name} type={type} value={form[name]} onChange={set} autoComplete={auto} />
  );

  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <GiSoccerBall className="auth-logo" />
        <h2>FIFA<b>Manager</b></h2>
        <p>Créez votre compte administrateur en quelques secondes.</p>
      </aside>
      <main className="auth-main">
        <form className="auth-card auth-card-lg" onSubmit={handleSubmit} noValidate>
          <h1>Inscription</h1>
          <div className="form-grid">
            <Field label="Nom" error={errors.nom}>{inp("nom", "text", "family-name")}</Field>
            <Field label="Prénom" error={errors.prenom}>{inp("prenom", "text", "given-name")}</Field>
            <Field label="Nom utilisateur" error={errors.username}>{inp("username", "text", "username")}</Field>
            <Field label="Email" error={errors.email}>{inp("email", "email", "email")}</Field>
            <Field label="Mot de passe" error={errors.password}>{inp("password", "password", "new-password")}</Field>
            <Field label="Confirmation mot de passe" error={errors.confirm}>{inp("confirm", "password", "new-password")}</Field>
          </div>
          <button className="btn btn-primary btn-block" type="submit">S’inscrire</button>
          <p className="auth-link"><Link to="/login">Déjà inscrit ? Connectez-vous</Link></p>
        </form>
      </main>
    </div>
  );
}
