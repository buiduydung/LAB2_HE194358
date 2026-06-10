import { Container, Nav, Navbar, Badge } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";

function Header({ cartCount }) {
  return (
    <Navbar
      expand="lg"
      bg="dark"
      variant="dark"
      sticky="top"
      className="shadow"
    >
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center gap-2">
          <img
            src="/images/lv-logo.png"
            alt="Louis Vuitton Logo"
            className="brand-logo"
          />
          <span className="fw-bold brand-name">LOUIS VUITTON</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#men">Men</Nav.Link>
            <Nav.Link href="#women">Women</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>

            <Nav.Link href="#cart">
              <FaShoppingCart className="me-1" />
              Cart
              <Badge bg="danger" pill className="ms-2">
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
