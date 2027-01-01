// Dynamic Content and Props
// Destruturing Props
import './productShowcase.css';


function Section({title, children}) {
  return (
    <section className='section'>
      <h2 className='section-title'>{title}</h2>
      <div className='section-content'>{children}</div>
    </section>
  )
}


function Card({children, className=""}) {
  return (
    <div className={className}>
      {children}  
    </div>
  )
}



function ProductCard({ name, price, description, image, isOnSale=false,salePrice = price }) {
  return (
    <Card className='product-card'>
      <img src={image} alt={name} className='product-img' />
      <h3 className='product-name'>{name} {isOnSale && <span className='sale-badge'>On Sale!</span>}</h3>
      <p className='product-description'>{description}</p>
        <span className='price'>
          { 
            isOnSale ? (
              <>
                <span className='original-price'>${price}</span>
                <span className='sale-price'>${salePrice}</span>
              </>
            ) : (
              `$${price}`
            )
          }
        </span>
      <button className='btn' onClick={() => alert(`Add ${name} to cart!`)}>Add to Cart</button>
    </Card>
  )
}



function ProductShowcase() {
  return (
    <>
    <h1 className="section-title text-center">Product Showcase</h1>
      <div className="product-container text-center">
        <Section title="Featured Products">
          <ProductCard
            name="Gaming Laptop"
            price={2499}
            description="High-performance laptop for gaming."
            image="/gaming.jpeg"
            isOnSale = {true}
            salePrice = {999}
          />
        </Section>

        <Section title="New Arrivals">
          <ProductCard
            name="Budget Laptop"
            price={1499}
            description="Affordable laptop for everyday use."
            image="/budget.jpeg"
            isOnSale={false}
            salePrice={999}
          />
        </Section>
        
        <Section title="Best Sellers">
          <ProductCard
            name="Ultrabook"
            price={1999}
            description="Lightweight and portable laptop."
            image="/ultrabook.jpeg"   
            isOnSale={true}
            salePrice={1999}
          />
        </Section>

        <Section title="Ultrabook Collection">
          <ProductCard
            name="Ultrabook"
            price={1999}
            description="Lightweight and portable laptop."
            image="/ultrabook.jpeg"   
            isOnSale={true}
            salePrice={1999}
          />
        </Section>
        
        <Section title="Custom Products">
          <ProductCard
            name="Custom Product"
            price={1999}
            description="Custom product description."
            image="/custom.jpg"
            isOnSale={false}
            salePrice={999}
          />
         </Section>
      </div>
    </>
  );
}

export default ProductShowcase;
