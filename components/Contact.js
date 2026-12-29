export default function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <div className="contact-heading">
          <p>GET IN TOUCH</p>
          <h2>Contact <span>Me</span></h2>

          <p>
            Have an opportunity or want to work together?
            Feel free to contact me.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">

            <h3>Let's Connect</h3>

            <div className="contact-item">
              <h4>Email</h4>
              <p>itxmalaika56@gmail.com</p>
            </div>
            <div className="contact-item">
              <h4>Phone Number</h4>
              <p>+92 3707123407</p>
            </div>
            <div className="contact-item">
              <h4>Location</h4>
              <p>Lahore, Pakistan</p>
            </div>

            <div className="contact-item">
              <h4>Availability</h4>
              <p>Open to Web Development Opportunities</p>
            </div>

          </div>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
              required
            />

            <textarea
              placeholder="Your Message"
              rows="6"
              required
            ></textarea>

            <a
                href="https://wa.me/923707123407?text=Hello%20Malaika,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20job%20opportunity."
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
                >
                Chat with Me on WhatsApp
                </a>

          </form>

        </div>

      </div>

    </section>
  );
}