import { useState } from "react";
import "../styles/contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">
      <div className="container">

        <div className="contact-header">
          <h1>Contact DriveEase</h1>
          <p>
            Have questions? We'd love to hear from you.
            Send us a message and our team will respond as soon as possible.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">

            <div className="info-card">
              <h3>📍 Address</h3>
              <p>
                DriveEase Headquarters<br />
                MG Road, Bengaluru,<br />
                Karnataka, India
              </p>
            </div>

            <div className="info-card">
              <h3>📞 Phone</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="info-card">
              <h3>📧 Email</h3>
              <p>support@driveease.com</p>
            </div>

            <div className="info-card">
              <h3>🕒 Working Hours</h3>
              <p>
                Monday – Sunday<br />
                24 Hours
              </p>
            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;