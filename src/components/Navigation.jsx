import "../index.css";

function Navigation() {
  return (
    <>
      <nav className="navigation">
        <div className="nav-logo font">RAAMAYANAM</div>
        <div className="nav-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#cards">Characters</a>
          <a href="#testimonial">Testimonial</a>
        </div>
      </nav>
    </>
  );
}

export default Navigation;
