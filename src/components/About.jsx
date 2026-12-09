
function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
          alt="Our store"
        />
      </div>

      <div className="about-content">
        <p className="about-label">ABOUT AURA</p>

        <h2>
          Style That Defines
          <span> You</span>
        </h2>

        <p>
          At Nova we believe that style is more than
          just fashion. It's a way to express yourself.
          We bring you modern, elegant and high-quality
          products that make your everyday life special.
        </p>

        <a href="#products" className="about-btn">
          Explore Collection
        </a>
      </div>

    </section>
  );
}

export default About;
