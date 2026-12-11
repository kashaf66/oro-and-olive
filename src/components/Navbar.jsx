import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        ORO <span>&</span> OLIVE
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#story">Our Story</a>
        <a href="#menu">Menu</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="reserve-btn">
        Reserve a Table
      </button>

    </nav>
  );
}

export default Navbar;