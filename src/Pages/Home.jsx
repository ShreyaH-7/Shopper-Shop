import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { SearchContext } from "../context/SearchContext";
import "../App.css";

function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { search } = useContext(SearchContext);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid">
      {filteredProducts.map((product) => (
        <div key={product.id} className="card">
          <img src={product.image} />
              <h3>{product.title}</h3>
           <p>${product.price}</p>
                    
<button onClick={() => addToCart(product)}> Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
