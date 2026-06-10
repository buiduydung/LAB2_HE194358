import { Card, Button, Badge } from "react-bootstrap";

function ProductCard({ product, isAdded, onAddToCart }) {
  const formatPrice = (price) => {
    return price.toLocaleString("vi-VN") + " VND";
  };

  return (
    <Card className="h-100 product-card luxury-card">
      <div className="product-img-box">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          className="product-img"
        />
      </div>

      <Card.Body className="d-flex flex-column text-center">
        <Badge className="luxury-badge mb-3">{product.status}</Badge>

        <Card.Title className="product-title">{product.name}</Card.Title>

        <Card.Text className="product-price">
          {formatPrice(product.price)}
        </Card.Text>

        <Button
          variant={isAdded ? "secondary" : "success"}
          disabled={isAdded}
          onClick={() => onAddToCart(product)}
          className="mt-auto"
        >
          {isAdded ? "Added to Cart" : "Add to Cart"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
