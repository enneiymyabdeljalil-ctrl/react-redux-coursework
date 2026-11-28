import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function PageHeader({ title, subtitle, badge, actions, back }) {
  return (
    <div className="page-header">
      <div>
        {back && (
          <Link to={back.to} className="back-link">
            <FiArrowLeft /> {back.label}
          </Link>
        )}
        <h1>
          {title} {badge !== undefined && <span className="count-pill">{badge}</span>}
        </h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}
