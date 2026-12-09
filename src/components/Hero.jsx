
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <p>WELCOME TO NOVA STORE</p>

        <h1>
          Discover Your
          <span> Perfect Style</span>
        </h1>

        <p>
          Explore our exclusive collection
          of modern and stylish everyday products.
        </p>

        <a href="#products" className="shop-btn">
          Shop Now →
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900"
          alt="Fashion collection"
        />
      </div>

    </section>
  );
}

export default Hero;
