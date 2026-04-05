import { useMemo } from "react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {

  // ✅ useMemo optimization 
  const memoizedProducts = useMemo(() => {
    console.log("Products processed...");
    return products;
  }, []);

  return (
    <div className="productsContainer">
      {memoizedProducts.map((product) => (
        <ProductCard key={product.id} {...product} />  // ✅ NO LINK
      ))}
    </div>
  );
}

export default Home;