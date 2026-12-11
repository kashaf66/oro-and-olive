import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-subtitle">
          FINE DINING EXPERIENCE
        </p>

        <h1>
          A Taste of <span>Elegance.</span>
        </h1>

        <p className="hero-description">
          Experience exceptional flavours, beautiful moments,
          and unforgettable dining at ORO & OLIVE.
        </p>

        <div className="hero-buttons">
          <button className="menu-btn">
            Explore Menu
          </button>

          <button className="book-btn">
            Reserve a Table
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;