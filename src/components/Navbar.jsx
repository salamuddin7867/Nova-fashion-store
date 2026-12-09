
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">NOVA</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="cart-btn">
        My Cart 🛒
      </button>
    </nav>
  );
}

export default Navbar;
