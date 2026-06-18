import { Mail, Trash2, User, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { createStudent, deleteStudent, fetchStudents } from "../api";

const initialForm = { cnie: "", firstName: "", lastName: "", email: "" };

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(initialForm);

  const loadStudents = () => {
    setLoading(true);
    fetchStudents()
      .then(setStudents)
      .catch(() => toast.error("Impossible de charger les etudiants"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.cnie || !form.firstName || !form.lastName || !form.email) {
      toast.error("Tous les champs sont obligatoires.");
      return;
    }

    setSubmitting(true);
    try {
      await createStudent(form);
      toast.success("Etudiant ajoute.");
      setForm(initialForm);
      loadStudents();
    } catch (error) {
      toast.error(error.response?.data?.error || "Impossible d'ajouter l'etudiant.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet etudiant ?")) return;

    try {
      await deleteStudent(id);
      toast.success("Etudiant supprime.");
      loadStudents();
    } catch {
      toast.error("Impossible de supprimer l'etudiant.");
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Etudiants</h1>
      <p className="page-subtitle">Ajoutez des etudiants et gerez la liste existante.</p>

      <div className="grid-2">
        <section className="card">
          <h2 className="section-title">Ajouter un etudiant</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">CNIE</label>
              <input className="form-input" name="cnie" placeholder="CD2387" value={form.cnie} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Prenom</label>
              <input className="form-input" name="firstName" placeholder="Ahmed" value={form.firstName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Nom</label>
              <input className="form-input" name="lastName" placeholder="Benali" value={form.lastName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" name="email" type="email" placeholder="student@email.com" value={form.email} onChange={handleChange} />
            </div>
            <button className="btn btn-primary full-btn" type="submit" disabled={submitting}>
              <UserPlus size={16} />
              {submitting ? "Enregistrement..." : "Ajouter l'etudiant"}
            </button>
          </form>
        </section>

        <section className="card">
          <h2 className="section-title">
            Tous les etudiants <span className="badge badge-blue">{students.length}</span>
          </h2>

          {loading ? (
            <div className="spinner" />
          ) : students.length === 0 ? (
            <div className="empty-state">
              <User size={38} />
              <p>Aucun etudiant pour le moment.</p>
            </div>
          ) : (
            <div className="list">
              {students.map((student) => (
                <div key={student.id} className="row">
                  <div className="avatar">
                    <User size={17} />
                  </div>
                  <div className="row-main">
                    <div className="row-title">
                      {student.firstName} {student.lastName}
                    </div>
                    <div className="row-meta">
                      <Mail size={12} /> {student.email}
                    </div>
                  </div>
                  <span className="badge badge-blue">{student.cnie}</span>
                  <button className="btn btn-danger icon-btn" type="button" onClick={() => handleDelete(student.id)} aria-label="Supprimer l'etudiant">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
