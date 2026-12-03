
function Footer() {
  return (
    <footer className="footer">
      <div className="social-links">
        <a href="#" aria-label="Facebook">
          <img src={`${import.meta.env.BASE_URL}facebook.png`} alt="Facebook" />
        </a>

        <a href="#" aria-label="X">
          X
        </a>

        <a href="#" aria-label="Instagram">
          <img src={`${import.meta.env.BASE_URL}instagram.png`} alt="Instagram" />
        </a>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 Astronomy Adventure · Made for exploring the universe
        </p>
      </div>
    </footer>
  );
}

export default Footer;
