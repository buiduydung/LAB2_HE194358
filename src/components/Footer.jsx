import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer id="contact" className="bg-dark text-white py-4">
      <Container>
        <Row>
          <Col md={6}>
            <h5 className="fw-bold">Shop Fashion</h5>
            <p className="mb-0">
              Clothing e-commerce website interface using React and
              React-Bootstrap.
            </p>
          </Col>

          <Col md={6} className="text-md-end mt-3 mt-md-0">
            <p className="mb-1">Student Name: Bui Duy Dung</p>
            <p className="mb-1">Student ID: HE194358</p>
            <p className="mb-1">Class Name: Software Engineering</p>
            <p className="mb-0">Email: dungbui2712@example.com</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
