import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return <h2 style={{ color: "white" }}>Product not found</h2>;
  }

  return (
    <div className="detailsPage">
      <div className="detailsCard">
        <img src={product.image} alt="product" />

        <h2>{product.name}</h2>
        <p>{product.description}</p>

        <h3>{product.price}</h3>

        {/* Features */}
        <div>
          {product.features.map((f, i) => (
            <span key={i}>{f} </span>
          ))}
        </div>

        <div className="specs">
          <h3>Specifications</h3>

          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Battery:</strong> {product.battery}</p>
          <p><strong>Connectivity:</strong> {product.connectivity}</p>
          <p><strong>Warranty:</strong> {product.warranty}</p>
          <p><strong>Color:</strong> {product.color}</p>
        </div>

        <p>🚚 Free Delivery Available</p>
      </div>
    </div>
  );
}

export default ProductDetails;