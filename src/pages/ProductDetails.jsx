import { Truck, ShieldCheck, SquareChevronsUp, Star } from "lucide-react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../css/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <h2>Loading product...</h2>;
  }
  return (
    <>
      <div className="basic-info">
        <div className="basic-info-left">
          <img src={product.images[0]} alt="Product Image" />
        </div>
        <div className="basic-info-right">
          <h6 className="stock-badge">{product.availabilityStatus}</h6>
          <h4 className="card-title">{product.title}</h4>
          <h5 className="brand">Brand: {product.brand}</h5>
          <h5 className="category">Category: {product.category}</h5>
          <h5 className="ratings">{product.rating}</h5>
          <h5 className="original-price">${product.price}</h5>
          <h5 className="price">${(product.price * (1 - product.discountPercentage / 100)).toFixed(2,)}</h5>
          <h6 className="discount-badge">{product.discountPercentage}% OFF</h6>
          <p className="card-text">{product.description}</p>
          <a href="#" className="btn btn-success">
            Buy Now
          </a>
        </div>
      </div>

      <div className="product-specification">
        <h3>Product Specifications</h3>
        <table className="spec-table">
          <thead>
            <tr>
              <th>Specification</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="spec-title">Product ID</td>
              <td className="spec-value">{product.id}</td>
            </tr>
            <tr>
              <td className="spec-title">SKU</td>
              <td className="spec-value">{product.sku}</td>
            </tr>
            <tr>
              <td className="spec-title">Brand</td>
              <td className="spec-value">{product.brand}</td>
            </tr>
            <tr>
              <td className="spec-title">Category</td>
              <td className="spec-value">{product.category}</td>
            </tr>
            <tr>
              <td className="spec-title">Weight</td>
              <td className="spec-value">{product.weight}</td>
            </tr>
            <tr>
              <td className="spec-title">Width</td>
              <td className="spec-value">{product.dimensions?.width}</td>
            </tr>
            <tr>
              <td className="spec-title">Height</td>
              <td className="spec-value">{product.dimensions?.height}</td>
            </tr>
            <tr>
              <td className="spec-title">Depth</td>
              <td className="spec-value">{product.dimensions?.depth}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="shipping-info">
        <h3>Shipping & Policies</h3>
        <div className="sp-card">
          <h5 className="icon">
            <Truck />
          </h5>
          <h3>Shipping</h3>
          <p className="shipping-info">{product.shippingInformation}</p>
        </div>
        <div className="sp-card">
          <h5 className="icon">
            <ShieldCheck />
          </h5>
          <h3>Warranty</h3>
          <p className="warrantyInformation">{product.warrantyInformation}</p>
        </div>
        <div className="sp-card">
          <h5 className="icon">
            <SquareChevronsUp />
          </h5>
          <h3>Return Policy</h3>
          <p className="returnPolicy">{product.returnPolicy}</p>
        </div>
      </div>

      <div className="tags">
  <h3>Product Tags</h3>

  <div className="tag-items">
    {product.tags.map((tag, index) => (
      <h4 className="tag" key={index}>
        {tag}
      </h4>
    ))}
  </div>
</div>

      <div className="product-reviews">
        <h3>Customer Reviews</h3>
        {product.reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <div className="customer-info">
              <h4 className="customer-name">{review.reviewerName}</h4>
              <h4 className="customer-name">{review.comment}</h4>
              <h4 className="customer-name">{review.date}</h4>
            </div>

            <div className="rating">
              {Array.from({ length: review.rating }, (_, i) => (
                <Star key={i} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="additional-info">
        <h3>Additional Information</h3>
        <table className="spec-table">
          <thead>
            <tr>
              <th>Information</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="spec-title">Barcode</td>
              <td className="spec-value">{product.meta?.barcode}</td>
            </tr>
            <tr>
              <td className="spec-title">QR Code</td>
              <td className="spec-value">{product.meta.qrCode}</td>
            </tr>
            <tr>
              <td className="spec-title">Created At</td>
              <td className="spec-value">{product.meta.createdAt}</td>
            </tr>
            <tr>
              <td className="spec-title">Updated At</td>
              <td className="spec-value">{product.meta.updatedAt}</td>
            </tr>
            <tr>
              <td className="spec-title">Minimum Order Quantity</td>
              <td className="spec-value">{product.minimumOrderQuantity}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ProductDetails;
