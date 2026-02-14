function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{ backgroundColor: "#1a1a40", padding: "15px" }} // Navy Blue
    >
      <div className="container">
        <a
          className="navbar-brand"
          href="#"
          style={{ fontWeight: "bold", fontSize: "24px", color: "#ff69b4" }} // Pink
        >
          Bubble's Creation
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#home" style={{ color: "#ffffff" }}>Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#products" style={{ color: "#ffffff" }}>Products</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact" style={{ color: "#ffffff" }}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;