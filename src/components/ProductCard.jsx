import { Link } from "react-router-dom";
import "../css/ProductCard.css";

function ProductCard({ product }) {
  return (
    <>
      <div className="card" style={{ width: "18rem" }}>
        <img src={product.images[0]} className="card-img-top" alt="..." />
        <div className="badges">
          <h6 className="stock-badge">{product.availabilityStatus}</h6>
          <h6 className="discount-badge">{product.discountPercentage}% OFF</h6>
        </div>
        <div className="card-body">
          <h4 className="card-title">{product.title}</h4>
          <h5 className="brand">Brand: {product.brand}</h5>
          <h5 className="category">Category: {product.category}</h5>
          <h5 className="ratings">{product.rating}</h5>
          <p className="card-text">{product.description}</p>
          <div className="price">
            <h5 className="original-price">${product.price}</h5>

            <h5 className="discounted-price">
              $
              {(product.price * (1 - product.discountPercentage / 100)).toFixed(
                2,
              )}
            </h5>
          </div>
          <div className="buttons">
            <Link to="/" className="btn btn-success">
              Buy Now
            </Link>
            <Link to={`/product/${product.id}`} className="btn btn-light">
              Details
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductCard;
