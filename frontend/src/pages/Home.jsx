import { ArrowRight, BookOpen, CheckCircle, ClipboardList, Users } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Users,
    color: "#38aeea",
    bg: "rgba(59, 130, 246, 0.12)",
    title: "Gestion des etudiants",
    desc: "Ajoutez les etudiants avec leur CNIE, leur nom et leur email, puis consultez la liste active.",
    to: "/students",
  },
  {
    icon: BookOpen,
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.12)",
    title: "Gestion des cours",
    desc: "Creez les cours universitaires avec un titre, une description et un nombre de credits.",
    to: "/courses",
  },
  {
    icon: ClipboardList,
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.12)",
    title: "Centre d'inscription",
    desc: "Inscrivez les etudiants, consultez le tableau de bord par CNIE et annulez les inscriptions valides.",
    to: "/enrollment",
  },
];

const rules = [
  "Maximum 3 etudiants par cours",
  "Annulation autorisee pendant 24 heures",
  "Les inscriptions en double sont bloquees",
  "Validation assuree par les microservices",
];

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-kicker">
          <span />
          Architecture Spring Microservices
        </div>
        <h1>Systeme de Gestion des Inscriptions</h1>
        <p>
          Une interface React connectee a un backend Spring microservices pour gerer les etudiants, les cours et les regles d'inscription.
        </p>
        <div className="hero-actions">
          <Link to="/enrollment" className="btn btn-primary">
            <ClipboardList size={17} />
            Aller aux inscriptions
            <ArrowRight size={16} />
          </Link>
          <Link to="/students" className="btn btn-ghost">
            <Users size={17} />
            Voir les etudiants
          </Link>
        </div>
      </section>

      <section className="grid-3" style={{ marginBottom: 28 }}>
        {features.map(({ icon: Icon, color, bg, title, desc, to }) => (
          <Link to={to} key={to} className="card feature-card">
            <div className="feature-icon" style={{ background: bg }}>
              <Icon size={22} color={color} />
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </Link>
        ))}
      </section>

      <section className="card rules-card">
        <h2 className="section-title">Regles metier</h2>
        <div className="rules-grid">
          {rules.map((rule) => (
            <div key={rule} className="rule-item">
              <CheckCircle size={16} color="var(--success)" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
