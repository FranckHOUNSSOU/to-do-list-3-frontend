import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <Container className="footer-wrapper mt-4">
      <Row className="pb-4 text-center text-md-start justify-content-between align-items-center">
        <Col md="auto">
          <p className="mb-0">
            &copy;September 2025 - App To Do List create during my academic internship at{' '}
            <a href="#" style={{color:"#8eef44ff"}}>RightCom</a>
          </p>
        </Col>
        <Col md="auto" className="pt-2 pt-md-0">
          <p className="mb-0">
            Crafted by{' '}
            <a href="#" className="text-decoration-none">
              Franck Hounssou
            </a>
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
