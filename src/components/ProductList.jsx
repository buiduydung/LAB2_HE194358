import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

function ProductList({ products, cartItems, onAddToCart }) {
  return (
    <section id="products" className="products-section py-5">
      <Container>
        <div className="text-center mb-5">
          <p className="section-subtitle">Luxury Collection</p>
          <h2 className="section-title">Louis Vuitton Products</h2>
          <p className="section-description">
            Discover elegant fashion items with premium and timeless style.
          </p>
        </div>

        <Row className="g-4">
          {products.map((product) => {
            const isAdded = cartItems.some((item) => item.id === product.id);

            return (
              <Col key={product.id} xs={12} sm={6} md={4}>
                <ProductCard
                  product={product}
                  isAdded={isAdded}
                  onAddToCart={onAddToCart}
                />
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}

export default ProductList;
