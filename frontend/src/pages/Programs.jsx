import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";
import programs from "../data/programs";

export default function Programs() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Academic Opportunities</span>
          <h1>Our Programs</h1>
          <p>
            Explore our courses and find a program that supports your
            educational goals.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Discover What You Can Study</h2>
            <p>
              Browse our programs and select a course to view its details.
              These are example programs and can be changed to your actual
              college offerings.
            </p>
          </div>

          <div className="grid grid-3">
            {programs.map((program) => (
              <article className="program-card card" key={program.id}>
                <div className="program-card-icon">
                  <GraduationCap size={40} />
                </div>

                <div className="program-card-content">
                  <span className="program-level">{program.level}</span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>

                  <div className="program-duration">
                    Duration: {program.duration}
                  </div>

                  <Link
                    to={`/programs/${program.id}`}
                    className="text-link"
                  >
                    View Course Details <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}