import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { products } from "./data/products";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    const isExist = cartItems.some((item) => item.id === product.id);

    if (!isExist) {
      setCartItems([...cartItems, product]);
    }
  };

  return (
    <>
      <Header cartCount={cartItems.length} />

      <main>
        <Banner />

        <ProductList
          products={products}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
