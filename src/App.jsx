import { useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";
import "./App.css";

const products = [
  { id: 1, name: "Everyday Tote", category: "Accessories", price: 38, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Minimal Watch", category: "Accessories", price: 120, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Studio Bottle", category: "Home goods", price: 28, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Classic Sneakers", category: "Footwear", price: 86, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85" },
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <Header cartCount={cartCount} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT — 2026</p>
            <h1>Good things.<br />Made to last.</h1>
            <p className="hero-description">Thoughtful essentials for slower mornings, longer weekends, and everything in between.</p>
            <a className="button button-dark" href="#shop">Shop the collection <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-image" role="img" aria-label="Minimal everyday accessories arranged in natural light" />
        </section>

        <section className="shop section-wrap" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">CURATED FOR YOU</p><h2>Shop the essentials</h2></div>
            <a className="text-link" href="#about">Our point of view <span aria-hidden="true">→</span></a>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={() => setCartCount((count) => count + 1)} />
            ))}
          </div>
        </section>

        <div id="about"><About /></div>
        <Services />
      </main>
      <Footer />
    </>
  );
}