import { BookOpen, Eye, Heart, Target } from "lucide-react";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Get to Know Us</span>
          <h1>About Our College</h1>
          <p>Discover our story, purpose and commitment to education.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-layout">
          <div className="about-image-placeholder">
            <BookOpen size={65} />
            <span>College Campus Image</span>
          </div>

          <div className="about-content">
            <span className="eyebrow">Our Introduction</span>
            <h2 className="page-section-title">
              Welcome to YOUR COLLEGE NAME
            </h2>

            <p>
              YOUR COLLEGE NAME is an educational institution committed to
              developing knowledgeable, responsible and compassionate
              individuals.
            </p>

            <p>
              We aim to provide an environment where students can explore
              ideas, develop their abilities, build meaningful relationships
              and prepare for service in their communities.
            </p>

            <p>
              Through teaching, learning and practical experiences, we
              encourage students to pursue excellence and lifelong growth.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Our Direction</span>
            <h2>Mission, Vision and Values</h2>
          </div>

          <div className="grid grid-3">
            <article className="about-info-card">
              <div className="info-icon"><Target /></div>
              <h3>Our Mission</h3>
              <p>
                To provide quality education that develops knowledge,
                character, leadership and a spirit of service.
              </p>
            </article>

            <article className="about-info-card">
              <div className="info-icon"><Eye /></div>
              <h3>Our Vision</h3>
              <p>
                To become a learning community that inspires individuals
                to make a positive and lasting contribution to society.
              </p>
            </article>

            <article className="about-info-card">
              <div className="info-icon"><Heart /></div>
              <h3>Our Values</h3>
              <p>
                We value integrity, respect, compassion, excellence,
                responsibility and lifelong learning.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-closing">
          <h2>Learning for a Meaningful Future</h2>
          <p>
            We welcome students who are ready to learn, grow and make
            a difference.
          </p>
        </div>
      </section>
    </>
  );
}