import { BookOpen, HeartHandshake, Users } from "lucide-react";

export default function StudentLife() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Life Beyond the Classroom</span>
          <h1>Student Life</h1>
          <p>
            Discover the experiences, friendships and opportunities
            that make college life meaningful.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Our Community</span>
            <h2>More Than Just a Classroom</h2>
            <p>
              We believe that meaningful education includes relationships,
              activities, personal development and community participation.
            </p>
          </div>

          <div className="grid grid-3">
            <article className="student-card">
              <div className="student-icon"><Users /></div>
              <h3>Community</h3>
              <p>
                Build friendships, learn together and become part of
                a supportive college community.
              </p>
            </article>

            <article className="student-card">
              <div className="student-icon"><BookOpen /></div>
              <h3>Learning Activities</h3>
              <p>
                Participate in academic discussions, group learning,
                workshops and educational activities.
              </p>
            </article>

            <article className="student-card">
              <div className="student-icon"><HeartHandshake /></div>
              <h3>Service and Leadership</h3>
              <p>
                Develop responsibility and leadership through opportunities
                to support others and serve the community.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="student-life-banner section">
        <div className="container student-life-banner-content">
          <span className="eyebrow">Grow Together</span>
          <h2>Make Your College Experience Count</h2>
          <p>
            Learning is a journey. Make every opportunity a chance
            to discover your strengths and develop new abilities.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Campus Gallery</h2>
            <p>
              Campus photographs and student activity images will be
              added here.
            </p>
          </div>

          <div className="grid grid-3">
            <div className="gallery-placeholder">Campus Life</div>
            <div className="gallery-placeholder">Student Activities</div>
            <div className="gallery-placeholder">College Community</div>
          </div>
        </div>
      </section>
    </>
  );
}