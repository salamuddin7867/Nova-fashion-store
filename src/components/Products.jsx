
function Products() {
  const products = [
    {
      name: "Classic Handbag",
      price: "$4500",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRV7e_cY184AuzoaTnY1Xq9LWK0NLU6yq9se0NnKSsTQ&s"
    },
    {
      name: "Stylish Watch",
      price: "$60",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjuHhcsVSeGM43HG0_DQeijfSXc7PJmvNB-ptIs-oxfg&s"
    },
    {
      name: "Premium Shoes",
      price: "$75",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJv_UJO8FpEzSDnMbmd2XVDNt6mh5-1vuvijJTn_DbPw&s=10"
    }
  ];

  return (
    <section className="products" id="products">
      <h2>Our Products</h2>
      <p className="product-subtitle">
        Explore our exclusive collection
      </p>

      <div className="product-container">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
