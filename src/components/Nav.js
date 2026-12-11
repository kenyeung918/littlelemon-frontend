function Nav() {
  return (
    <nav
      className="navbar"
      aria-label="Main Navigation"
    >
      <div className="logo">
        <img
          src="/images/logo.png"
          alt="Little Lemon Logo"
        />
      </div>

      <ul className="nav-list">
        <li>Home</li>
        <li>About</li>
        <li>Menu</li>
        <li>Reservations</li>
        <li>Order Online</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}

export default Nav;