import { Button, Row, Col } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';

function PageHeader() {
  const user = {
    name: 'Catherine Pike',
    avatar: '/static/images/avatars/1.jpg'
  };
  return (
    <Row className="justify-content-between align-items-center">
      <Col>
        <h3 className="mb-2">Projets</h3>
        <p className="text-muted mb-0">
          {user.name}, these are your recent projets
        </p>
      </Col>
      <Col xs="auto">
        <Button 
          variant="primary"
          className="d-flex align-items-center gap-2"
        >
          <FaPlus size={14} />
          Create Projet
        </Button>
      </Col>
    </Row>
  );
}

export default PageHeader;
