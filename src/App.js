import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import AddProductForm from "./components/AddProductForm";
import "./App.css";

function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    
    fetch("https://dummyjson.com/products")

      .then((res) => res.json())

      .then((data) => setProducts(data.products));

  }, []);

  const addProduct = (product) => {

    setProducts([product, ...products]);

  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="app">

      <h1 className="app__title">Products</h1>

      <AddProductForm addProduct={addProduct} />

      <div className="app__products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} deleteProduct={deleteProduct}/>
        ))}
      </div>

    </div>
  );

}

export default App;