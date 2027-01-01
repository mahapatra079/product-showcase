// Dynamic Content and Props
// Destruturing Props

import './productShowcase.css';
import Section from './components/Section/Section.js';
import ProductCard from './components/ProductCard/ProductCard.js';
import products from './components/data/products.js';
import ProductShowcase from './ProductShowcase';


function App() {

  return (
    <div className="product">
      <header>
        <h1 className="section-title text-center">Product Showcase</h1>
      </header>
      <main>
        <Section title="Featured Products" className="featured-products">
          {products.map(product => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </Section>

        <hr />

        <h2 className="section-title text-center">Dynamic Content and Props</h2>
        <ProductShowcase />
      </main>
    </div>
  );
}

export default App;
