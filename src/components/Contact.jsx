export default function Contact({ contact }) {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-header">
        <h2>Contact Me</h2>
        <p className="contact-intro">Getting in touch is easy!</p>
      </div>

      <div className="contact-grid">
        <div className="contact-panel">
          <p className="contact-copy">
            If you'd like to work together, feel free to reach out.
          </p>

          <div className="contact-details">
            <p>Addis Ababa, Ethiopia</p>
            <p>
              <strong>Phone:</strong>{' '}
              <a href={`tel:${contact.phone_no}`}>{contact.phone_no}</a>
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>

          <div className="contact-social">
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={contact.telegram} target="_blank" rel="noreferrer">
              Telegram
            </a>
          </div>
        </div>

        <form className="contact-form">
          <label>
            Your Name
            <input type="text" placeholder="Your Name" />
          </label>
          <label>
            Your Email
            <input type="email" placeholder="Your Email" />
          </label>
          <label>
            Write us about any project. We’d love to work with you!
            <textarea placeholder="Your Message" rows="5" />
          </label>
          <button type="submit" className="contact-submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
