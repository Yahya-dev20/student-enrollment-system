import { CheckCircle, ClipboardList, Clock, Search, Trash2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { cancelEnrollment, enrollStudent, fetchCourses, fetchMyEnrollments } from "../api";

export default function Enrollment() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ cnie: "", courseId: "" });
  const [submitting, setSubmitting] = useState(false);
  const [dashCnie, setDashCnie] = useState("");
  const [enrollments, setEnrollments] = useState([]);
  const [dashLoading, setDashLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .catch(() => toast.error("Impossible de charger les cours"));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleEnroll = async (event) => {
    event.preventDefault();
    if (!form.cnie || !form.courseId) {
      toast.error("Le CNIE et le cours sont obligatoires.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await enrollStudent({ cnie: form.cnie.trim(), courseId: Number.parseInt(form.courseId, 10) });
      toast.success(`Inscription au cours ${result.courseName} reussie.`);
      if (dashCnie.trim().toUpperCase() === form.cnie.trim().toUpperCase()) {
        const data = await fetchMyEnrollments(dashCnie.trim());
        setEnrollments(data);
      }
      setForm({ cnie: "", courseId: "" });
    } catch (error) {
      toast.error(error.response?.data?.error || "Inscription impossible.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDashboard = async (event) => {
    event.preventDefault();
    if (!dashCnie.trim()) {
      toast.error("Saisissez un CNIE.");
      return;
    }

    setDashLoading(true);
    setSearched(true);
    try {
      const data = await fetchMyEnrollments(dashCnie.trim());
      setEnrollments(data);
      if (data.length === 0) toast("Aucune inscription trouvee pour ce CNIE.");
    } catch (error) {
      toast.error(error.response?.data?.error || "Etudiant introuvable.");
      setEnrollments([]);
    } finally {
      setDashLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Annuler cette inscription ?")) return;

    try {
      await cancelEnrollment(id);
      toast.success("Inscription annulee.");
      setEnrollments((current) => current.filter((item) => item.enrollmentId !== id));
    } catch (error) {
      toast.error(error.response?.data?.error || "Impossible d'annuler cette inscription.");
    }
  };

  const formatDate = (iso) => {
    if (!iso) return "-";
    return new Date(iso).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="page">
      <h1 className="page-title">Centre d'inscription</h1>
      <p className="page-subtitle">Inscrivez les etudiants aux cours et gerez leurs inscriptions.</p>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <section className="card">
          <div className="card-heading">
            <div className="avatar">
              <ClipboardList size={18} />
            </div>
            <h2 className="section-title">Nouvelle inscription</h2>
          </div>

          <form onSubmit={handleEnroll}>
            <div className="form-group">
              <label className="form-label">CNIE de l'etudiant</label>
              <input className="form-input" name="cnie" placeholder="CD2387" value={form.cnie} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Cours</label>
              <select className="form-input" name="courseId" value={form.courseId} onChange={handleChange}>
                <option value="">Choisir un cours</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title} ({course.credits} cr)
                  </option>
                ))}
              </select>
            </div>

            <div className="notice">
              Maximum 3 etudiants par cours. L'annulation est autorisee uniquement pendant les 24 premieres heures.
            </div>

            <button className="btn btn-primary full-btn" type="submit" disabled={submitting}>
              <ClipboardList size={16} />
              {submitting ? "Inscription..." : "Inscrire l'etudiant"}
            </button>
          </form>
        </section>

        <section className="card">
          <div className="card-heading">
            <div className="avatar success">
              <Search size={18} />
            </div>
            <h2 className="section-title">Tableau de bord etudiant</h2>
          </div>

          <form onSubmit={handleDashboard}>
            <div className="form-group">
              <label className="form-label">CNIE</label>
              <input className="form-input" placeholder="CD2387" value={dashCnie} onChange={(event) => setDashCnie(event.target.value)} />
            </div>
            <button className="btn btn-ghost full-btn" type="submit">
              <Search size={16} />
              Rechercher les inscriptions
            </button>
          </form>

          {dashLoading && <div className="spinner" />}

          {!dashLoading && searched && enrollments.length === 0 && (
            <div className="empty-state">
              <ClipboardList size={38} />
              <p>Aucune inscription trouvee.</p>
            </div>
          )}

          {!dashLoading && enrollments.length > 0 && (
            <div className="list enrollment-list">
              <div className="row-meta">
                {enrollments.length} inscription{enrollments.length > 1 ? "s" : ""} trouvee{enrollments.length > 1 ? "s" : ""} pour {dashCnie}
              </div>
              {enrollments.map((enrollment) => (
                <div key={enrollment.enrollmentId} className="row">
                  <div className="row-main">
                    <div className="row-title">{enrollment.courseName}</div>
                    <div className="row-meta">
                      <Clock size={12} /> {formatDate(enrollment.date)}
                    </div>
                  </div>
                  {enrollment.deletable ? (
                    <span className="badge badge-green">
                      <CheckCircle size={11} /> Annulable
                    </span>
                  ) : (
                    <span className="badge badge-red">
                      <XCircle size={11} /> Verrouillee
                    </span>
                  )}
                  <button
                    className="btn btn-danger icon-btn"
                    type="button"
                    disabled={!enrollment.deletable}
                    onClick={() => handleCancel(enrollment.enrollmentId)}
                    aria-label="Annuler l'inscription"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="grid-3">
        <div className="card info-card">
          <span className="info-number">3</span>
          <h3>Capacite maximale</h3>
          <p>Chaque cours accepte au maximum trois etudiants.</p>
        </div>
        <div className="card info-card">
          <span className="info-number">24h</span>
          <h3>Delai d'annulation</h3>
          <p>Les nouvelles inscriptions peuvent etre annulees pendant les premieres 24 heures.</p>
        </div>
        <div className="card info-card">
          <span className="info-number">8080</span>
          <h3>API Gateway</h3>
          <p>Le frontend communique avec les services via l'API Gateway.</p>
        </div>
      </section>
    </div>
  );
}
