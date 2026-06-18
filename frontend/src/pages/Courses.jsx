import { BookOpen, BookPlus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { createCourse, deleteCourse, fetchCourses } from "../api";

const initialForm = { title: "", description: "", credits: "" };
const creditColors = { 1: "badge-yellow", 2: "badge-yellow", 3: "badge-blue", 4: "badge-green", 5: "badge-green", 6: "badge-green" };

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(initialForm);

  const loadCourses = () => {
    setLoading(true);
    fetchCourses()
      .then(setCourses)
      .catch(() => toast.error("Impossible de charger les cours"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title || !form.credits) {
      toast.error("Le titre et les credits sont obligatoires.");
      return;
    }

    setSubmitting(true);
    try {
      await createCourse({ ...form, credits: Number.parseInt(form.credits, 10) });
      toast.success("Cours ajoute.");
      setForm(initialForm);
      loadCourses();
    } catch (error) {
      toast.error(error.response?.data?.error || "Impossible d'ajouter le cours.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce cours ?")) return;

    try {
      await deleteCourse(id);
      toast.success("Cours supprime.");
      loadCourses();
    } catch {
      toast.error("Impossible de supprimer le cours.");
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Cours</h1>
      <p className="page-subtitle">Creez et gerez les cours disponibles pour les inscriptions.</p>

      <div className="grid-2">
        <section className="card">
          <h2 className="section-title">Ajouter un cours</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Titre</label>
              <input className="form-input" name="title" placeholder="Spring Framework" value={form.title} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <input className="form-input" name="description" placeholder="Short description" value={form.description} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Credits</label>
              <input className="form-input" name="credits" type="number" min="1" max="6" placeholder="3" value={form.credits} onChange={handleChange} />
            </div>
            <button className="btn btn-primary full-btn" type="submit" disabled={submitting}>
              <BookPlus size={16} />
              {submitting ? "Enregistrement..." : "Ajouter le cours"}
            </button>
          </form>
        </section>

        <section className="card">
          <h2 className="section-title">
            Tous les cours <span className="badge badge-blue">{courses.length}</span>
          </h2>

          {loading ? (
            <div className="spinner" />
          ) : courses.length === 0 ? (
            <div className="empty-state">
              <BookOpen size={38} />
              <p>Aucun cours pour le moment.</p>
            </div>
          ) : (
            <div className="list">
              {courses.map((course) => (
                <div key={course.id} className="row">
                  <div className="avatar success">
                    <BookOpen size={17} />
                  </div>
                  <div className="row-main">
                    <div className="row-title">{course.title}</div>
                    <div className="row-meta">{course.description || "Aucune description"}</div>
                  </div>
                  <span className={`badge ${creditColors[course.credits] || "badge-blue"}`}>{course.credits} cr</span>
                  <button className="btn btn-danger icon-btn" type="button" onClick={() => handleDelete(course.id)} aria-label="Supprimer le cours">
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
