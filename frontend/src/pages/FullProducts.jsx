import { useLocation, useNavigate, useParams } from "react-router-dom";
import { featuredProducts } from "./Products";
import "./FullProducts.css";

const FullProducts = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const productId = location.state?.id || id;
  const product = featuredProducts.find((item) => item._id === productId);

  if (!product) {
    return (
      <main className="full-product-page">
        <section className="full-product-empty">
          <p className="full-product-eyebrow">PRODUCT NOT FOUND</p>
          <h1>This product is unavailable.</h1>
          <button type="button" onClick={() => navigate("/products")}>
            Back to products
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="full-product-page">
      <button
        className="full-product-back"
        type="button"
        onClick={() => navigate("/products")}
      >
        <span aria-hidden="true">&#8592;</span> Back to products
      </button>

      <article className="full-product-card">
        <div className="full-product-image">
          <img src={product.imageUrl} alt={product.title} />
        </div>

        <div className="full-product-info">
          <p className="full-product-eyebrow">FEATURED PRODUCT</p>
          <h1>{product.title}</h1>
          <p className="full-product-description">{product.description}</p>

          <div className="full-product-price">
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 2,
            }).format(product.price)}
          </div>

          <div className="full-product-actions">
            <button className="full-product-primary" type="button">
              Add to cart
            </button>
            <button className="full-product-secondary" type="button">
              Buy now
            </button>
          </div>

          <ul className="full-product-benefits">
            <li>Free delivery</li>
            <li>Easy 7-day returns</li>
            <li>Secure checkout</li>
          </ul>
        </div>
      </article>
    </main>
  );
};

export default FullProducts;
