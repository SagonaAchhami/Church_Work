import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Users,
} from "lucide-react";
import programs from "../data/programs";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-content">
          <div className="home-hero-text">
            <span className="eyebrow">Welcome to our college</span>

            <h1>
              Growing in Knowledge,
              <br />
              <span>Serving with Purpose.</span>
            </h1>

            <p>
              Discover an educational community committed to learning,
              character development, faith and meaningful service.
            </p>

            <div className="hero-actions">
              <Link to="/programs" className="btn btn-primary">
                Explore Our Programs <ArrowRight size={17} />
              </Link>

              <Link to="/about" className="btn btn-outline">
                Discover Our College
              </Link>
            </div>
          </div>

          <div className="hero-image-placeholder">
            <div className="hero-image-content">
              <GraduationCap size={65} />
              <h2>YOUR COLLEGE NAME</h2>
              <p>Knowledge • Character • Service</p>
            </div>
          </div>
        </div>
      </section>

      <section className="welcome-section section">
        <div className="container welcome-grid">
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2 className="page-section-title">
              A Place to Learn, Grow and Make a Difference
            </h2>
            <p>
              Welcome to YOUR COLLEGE NAME. We believe education is more than
              acquiring knowledge. It is about developing character,
              discovering purpose and preparing people to contribute
              positively to society.
            </p>
            <p>
              Our college aims to provide an encouraging learning environment
              where students can grow academically, personally and spiritually.
            </p>

            <Link to="/about" className="text-link">
              Learn More About Us <ArrowRight size={17} />
            </Link>
          </div>

          <div className="welcome-card">
            <div className="welcome-card-icon">
              <BookOpen size={36} />
            </div>
            <h3>Education with Purpose</h3>
            <p>
              Encouraging students to develop knowledge, wisdom, integrity
              and a commitment to serving others.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">What Guides Us</span>
            <h2>Our Core Values</h2>
            <p>
              The principles that shape our learning community and guide
              our educational mission.
            </p>
          </div>

          <div className="grid grid-3">
            <div className="value-card">
              <BookOpen size={34} />
              <h3>Knowledge</h3>
              <p>
                Building a strong foundation of learning, understanding
                and critical thinking.
              </p>
            </div>

            <div className="value-card">
              <HeartHandshake size={34} />
              <h3>Character</h3>
              <p>
                Encouraging honesty, compassion, responsibility and
                personal growth.
              </p>
            </div>

            <div className="value-card">
              <Users size={34} />
              <h3>Service</h3>
              <p>
                Preparing students to contribute meaningfully to their
                communities and society.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="program-section section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Study With Us</span>
            <h2>Explore Our Programs</h2>
            <p>
              Discover educational opportunities designed to support
              your academic and personal development.
            </p>
          </div>

          <div className="grid grid-3">
            {programs.map((program) => (
              <article className="program-card card" key={program.id}>
                <div className="program-card-icon">
                  <GraduationCap size={36} />
                </div>
                <div className="program-card-content">
                  <span className="program-level">{program.level}</span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <span className="program-duration">
                    Duration: {program.duration}
                  </span>

                  <Link
                    to={`/programs/${program.id}`}
                    className="text-link"
                  >
                    View Program <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="center-action">
            <Link to="/programs" className="btn btn-primary">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta section">
        <div className="container home-cta-inner">
          <div>
            <span className="eyebrow">Your Journey Starts Here</span>
            <h2>Take the Next Step in Your Education</h2>
            <p>
              Contact our college to learn more about programs and admission
              opportunities.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Contact Us <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}