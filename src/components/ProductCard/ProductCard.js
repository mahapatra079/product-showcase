
import Card from '../Card/Card.js';

function ProductCard({ name, price, description, image, isOnSale = false, salePrice = price }) {
  return (
    <Card className='product-card mb-10'>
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

export default ProductCard;