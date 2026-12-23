export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        <button className="add-button" type="button" onClick={onAdd} aria-label={`Add ${product.name} to cart`}>+</button>
      </div>
      <div className="product-info">
        <div><h3>{product.name}</h3><p>{product.category}</p></div>
        <span>₦{product.price}</span>
      </div>
    </article>
  );
}