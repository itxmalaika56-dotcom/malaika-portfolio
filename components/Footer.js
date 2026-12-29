
export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Malaika <span>Rehman</span></h2>
          <p>Web Developer | Creative Thinker</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Connect With Me</h3>

          <a href="https://github.com/itxmalaika56-dotcom" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/malaika-rehman-a4783539a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">LinkedIn</a>
          <a href="https://wa.me/923707123407" target="_blank">WhatsApp</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
         © 2026 Malaika Rehman.
          All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}