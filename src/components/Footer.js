function Footer() {
  return (
    <footer>

      <div className="footer-logo">
        <img
          src="/images/logo_footer.png"
          alt="Little Lemon Footer Logo"
        />
      </div>

      <div>
        <h3>Navigation</h3>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Menu</li>
          <li>Reservations</li>
        </ul>
      </div>

      <div>
        <h3>Contact</h3>
        <p>Little Lemon</p>
        <p>Chicago</p>
        <p>info@littlelemon.com</p>
      </div>

      <div>
        <h3>Social Media</h3>
        <p>Facebook</p>
        <p>Instagram</p>
      </div>

    </footer>
  );
}

export default Footer;