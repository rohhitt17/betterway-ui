import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        setCategories(["all", ...new Set(data.map(p => p.category))]);
      });
  }, []);

  useEffect(() => {
    let updated = [...products];

    if (selectedCategory !== "all") {
      updated = updated.filter(p => p.category === selectedCategory);
    }

    if (sortOrder === "low") updated.sort((a, b) => a.price - b.price);
    if (sortOrder === "high") updated.sort((a, b) => b.price - a.price);

    setFilteredProducts(updated);
  }, [selectedCategory, sortOrder, products]);

  return (
    <div className="container">
      <h1>Product Listing</h1>

      <div className="controls">
        <select onChange={e => setSelectedCategory(e.target.value)}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select onChange={e => setSortOrder(e.target.value)}>
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      <div className="products">
        {filteredProducts.map(product => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.category}</p>
            <p className="price">₹ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;