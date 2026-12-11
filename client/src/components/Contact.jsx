function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <h2>Contact Us</h2>

        <p className="contact-intro">
          Have a question? Get in touch with Ideal Children's Paradise
          Public School.
        </p>

        <div className="contact-details">

          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Address</h3>
            <p>
              Ideal Children's Paradise Public School,
              Salarpur, Noida Sector-107, G.B.N.
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Phone</h3>
            <p>
              Contact the school office:
              <br />
              9313989386
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">✉️</div>
            <h3>Email</h3>
            <p>
              sunit25031978irh@gmail.com
            </p>
          </div>

        </div>

        <div className="contact-message">
          <h3>We are happy to help!</h3>

          <p>
            For admissions, school information or any other enquiry,
            please contact the school administration.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contact;