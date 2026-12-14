import "./Products.css";
import { useNavigate } from "react-router-dom";

export const featuredProducts = [
  {
    _id: "featured-1",
    title: "Classic Leather Watch",
    description: "A timeless everyday watch with a premium leather strap.",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-2",
    title: "Wireless Headphones",
    description: "Immersive sound and all-day comfort for work and travel.",
    price: 3999,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-3",
    title: "Minimal Desk Lamp",
    description: "Warm adjustable lighting designed for focused spaces.",
    price: 1899,
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-4",
    title: "Canvas Backpack",
    description: "A durable everyday backpack with practical storage.",
    price: 2199,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-5",
    title: "Ceramic Coffee Mug",
    description: "Hand-finished stoneware for slow morning coffees.",
    price: 899,
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-6",
    title: "Modern Sneakers",
    description: "Lightweight everyday sneakers with a clean silhouette.",
    price: 3299,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-7",
    title: "Indoor Plant Set",
    description: "A fresh mix of easy-care plants for any room.",
    price: 1499,
    imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "featured-8",
    title: "Portable Speaker",
    description: "Rich portable sound for indoor and outdoor listening.",
    price: 2799,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
  },
];

const Products = () => {
  const navigate = useNavigate();

  const handleView = (id)=>{
    navigate(`/product-view/${id}`, { state: { id } })
  }
  return (
    <main className="products-page">
      <header className="products-heading">
        <p>OUR COLLECTION</p>
        <h1>Featured products</h1>
      </header>

      <section className="products-grid" aria-label="Products">
        {featuredProducts.map((product) => (
          <article className="product-card" key={product._id}>
            <div className="product-card-image">
              <img src={product.imageUrl} alt={product.title} />
            </div>
            <div className="product-card-content">
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <strong>
                {new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                  maximumFractionDigits: 2,
                }).format(product.price)}
              </strong>
              <button onClick={()=>handleView(product._id)} className="product-card-view" type="button">
                View
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Products;
