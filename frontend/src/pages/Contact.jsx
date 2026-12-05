
import { useState } from "react";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";

const mapUrl =
  "https://www.google.com/maps/place/Kripa+church/@27.6969137,85.3668325,18.02z/data=!4m6!3m5!1s0x39eb1b0001eba437:0x8cfe01a49616f896!8m2!3d27.6967404!4d85.3678793!16s%2Fg%2F11z8p1g344";

const mapEmbedUrl =
  "https://maps.google.com/maps?q=27.6967404,85.3678793&z=17&output=embed";

export default function Contact() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setFormMessage(
      "This is a website preview. The contact form will be connected to the backend before launch."
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">We Would Love to Hear From You</span>
          <h1>Contact Us</h1>
          <p>
            Have a question about our college or programs? Get in touch.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-information">
            <span className="eyebrow">Get In Touch</span>
            <h2 className="page-section-title">
              We Are Here to Help
            </h2>

            <p>
              Contact us for information about our programs, admissions
              and other college-related questions.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon"><MapPin /></div>
              <div>
                <h3>Our Address</h3>
                <p>Kripa Church, Nepal</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon"><Phone /></div>
              <div>
                <h3>Phone Number</h3>
                <p>
                  <a href="tel:+9779841635885">
                    +977 9841635885
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon"><Mail /></div>
              <div>
                <h3>Email Address</h3>
                <p>
                  <a href="mailto:newkp.paul@gmail.com">
                    newkp.paul@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send Us a Message</h2>
            <p>Fill in the details below.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to ask?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Submit Message
              </button>

              {formMessage && (
                <p className="form-notice" role="status">
                  {formMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Actual campus map */}
      <section className="map-section">
        <div className="container">
          <span className="eyebrow">Visit Us</span>
          <h2>Find Our Campus</h2>
          <p>Find our campus location on Google Maps.</p>

          <div
            style={{
              width: "100%",
              height: "420px",
              overflow: "hidden",
              borderRadius: "16px",
              marginTop: "25px",
              border: "1px solid #B8CFB3",
            }}
          >
            <iframe
              title="Kripa Church campus location"
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "20px",
            }}
          >
            Get Directions on Google Maps
            <ExternalLink size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
