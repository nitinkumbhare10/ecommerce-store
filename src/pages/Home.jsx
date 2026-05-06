import { useState, useMemo } from 'react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Truck, Shield, Zap } from 'lucide-react';

export default function Home() {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let result = products.filter(p => {
      const catMatch = activeCat === "All" || p.category === activeCat;
      const searchMatch = p.name.toLowerCase().includes(search.toLowerCase());
      return catMatch && searchMatch;
    });

    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCat, search, sortBy]);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Welcome to my <strong>Store</strong></h1>
          <p>Buy products here at reasonable prices.</p>
          <a href="#products" className="btn-primary">
            Shop Now <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <section className="features-bar">
        <div className="container features-grid">
          <div className="feature-item">
            <Truck size={24} />
            <div>
              <h3>Free Shipping</h3>
              <p>On orders over ₹4,000</p>
            </div>
          </div>
          <div className="feature-item">
            <Shield size={24} />
            <div>
              <h3>Secure Payment</h3>
              <p>100% secure checkout</p>
            </div>
          </div>
          <div className="feature-item">
            <Zap size={24} />
            <div>
              <h3>Fast Delivery</h3>
              <p>2-3 business days</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="products-section container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Our Products</h2>
          </div>
          <div className="controls">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
              <option value="default">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="categories-tab">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`category-btn ${activeCat === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="product-grid">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try adjusting your search or filters.</p>
            <button onClick={() => { setActiveCat("All"); setSearch(""); }} className="add-btn">
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
