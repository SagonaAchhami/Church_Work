
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  FileText,
  Images,
  Megaphone,
  ArrowRight
} from "lucide-react";
import { adminApi } from "../services/adminApi";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    program: 0,
    page: 0,
    announcement: 0,
    gallery: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCounts() {
      try {
        const types = [
          "program",
          "page",
          "announcement",
          "gallery"
        ];

        const results = await Promise.all(
          types.map((type) => adminApi.list(type))
        );

        if (active) {
          setCounts({
            program: results[0].items.length,
            page: results[1].items.length,
            announcement: results[2].items.length,
            gallery: results[3].items.length
          });
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCounts();

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { title: "Programs", count: counts.program, icon: BookOpen, path: "/admin/programs" },
    { title: "Pages", count: counts.page, icon: FileText, path: "/admin/pages" },
    { title: "Announcements", count: counts.announcement, icon: Megaphone, path: "/admin/settings" },
    { title: "Gallery items", count: counts.gallery, icon: Images, path: "/admin/settings" }
  ];

  return (
    <div>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Welcome to your college website management area.</p>
        </div>
      </div>

      {error && <div className="admin-alert">{error}</div>}

      <div className="admin-stat-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link className="admin-stat-card" to={card.path} key={card.title}>
              <div className="admin-stat-icon">
                <Icon size={22} />
              </div>
              <span>{card.title}</span>
              <strong>{loading ? "—" : card.count}</strong>
              <small>Manage {card.title.toLowerCase()}</small>
            </Link>
          );
        })}
      </div>

      <section className="admin-panel admin-quick-panel">
        <div>
          <h2>Manage your website</h2>
          <p>
            Add new programs, update college information and manage
            announcements from one place.
          </p>
        </div>
        <Link className="admin-primary-button" to="/admin/programs">
          Manage programs <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}
