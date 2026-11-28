import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { getProduct } from '../services/productService'
import '../css/Product.css'

function Product() {

  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
  
      async function loadProducts() {
        try {
          setLoading(true)
          setError('')

          const data = await getProduct()
  
          setProducts(data.products)
  
        } catch (err) {
          setError(err.message)
  
        } finally {
          setLoading(false)
        }
      }
  
      loadProducts()
  
    }, []);

  return (
    <>
        <div className="container py-5 product-page">
            <div className="text-center mb-5 product-heading">
                <h1 className="fw-bold">
                    Our Products
                </h1>
            </div>

            {loading && (
                <div className="loading-container">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>

                    <p className="mt-3">
                        Fetching Prducts...
                    </p>
                </div>
            )}

            {error && (
                <div className="alert alert-danger text-center product-error">
                    {error}
                </div>
            )}

            {products && !loading && !error && (
                <div className="product-grid">
                    {products.map(product => 
                        <ProductCard key = {product.id} product = {product} />
                    )}
                </div>
            )}
        </div>

        <footer className="product-footer">
            <small>
            ...
            </small>
      </footer>
    </>
  )
}

export default Product
