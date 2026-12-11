import './Story.css';

function Story() {
  return (
    <section className="story" id="story">

      <div className="story-image">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
          alt="Luxury restaurant dining experience"
        />
      </div>

      <div className="story-content">

        <p className="story-subtitle">
          OUR STORY
        </p>

        <h2>
          A Story of <span>Passion</span> & Flavour
        </h2>

        <p>
          At ORO & OLIVE, we believe dining is more than
          just food. It is an experience filled with
          unforgettable flavours, warm hospitality,
          and beautiful moments.
        </p>

        <p>
          Every dish is carefully prepared using quality
          ingredients and a passion for excellence.
        </p>

        <button className="story-btn">
          Discover Our Menu
        </button>

      </div>

    </section>
  );
}

export default Story;