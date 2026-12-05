import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, GraduationCap } from "lucide-react";
import programs from "../data/programs";

export default function ProgramDetails() {
  const { id } = useParams();

  const program = programs.find((item) => item.id === id);

  if (!program) {
    return (
      <section className="section">
        <div className="container not-found">
          <h1>Course Not Found</h1>
          <p>
            Sorry, we couldn't find the course you requested.
          </p>
          <Link to="/programs" className="btn btn-primary">
            Browse All Programs
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{program.level}</span>
          <h1>{program.title}</h1>
          <p>{program.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container course-detail-layout">
          <div className="course-detail-main">
            <Link to="/programs" className="text-link back-link">
              <ArrowLeft size={17} /> Back to Programs
            </Link>

            <h2>About This Program</h2>
            <p>{program.details}</p>

            <h2>Subjects You Will Explore</h2>

            <div className="subject-list">
              {program.subjects.map((subject, index) => (
                <div className="subject-item" key={subject}>
                  <span>{index + 1}</span>
                  <p>{subject}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="course-detail-sidebar">
            <div className="course-sidebar-icon">
              <GraduationCap size={42} />
            </div>

            <h3>Program Information</h3>

            <div className="course-meta">
              <Clock size={19} />
              <div>
                <strong>Duration</strong>
                <p>{program.duration}</p>
              </div>
            </div>

            <div className="course-meta">
              <BookOpen size={19} />
              <div>
                <strong>Study Level</strong>
                <p>{program.level}</p>
              </div>
            </div>

            <Link to="/contact" className="btn btn-primary course-contact">
              Ask About Admission
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}