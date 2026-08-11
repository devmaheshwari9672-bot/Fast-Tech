function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>
            <span>FAST</span> NEWS
          </h2>

          <p>
            Fast News is your trusted destination for the
            latest news, technology, sports, business and
            world updates.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#latest">Latest News</a>
          <a href="#technology">Technology</a>
          <a href="#sports">Sports</a>
        </div>

        <div className="footer-links">
          <h3>Categories</h3>
          <a href="#">India</a>
          <a href="#">Business</a>
          <a href="#">Health</a>
          <a href="#">World</a>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <span>f</span>
            <span>𝕏</span>
            <span>◎</span>
            <span>▶</span>
          </div>
        </div>
      </div>

      <div className="copyright">
        © 2026 FAST NEWS. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;