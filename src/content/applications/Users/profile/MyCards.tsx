import { ChangeEvent, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  Card,
  OverlayTrigger,
  Tooltip,
  Button
} from 'react-bootstrap';
import { FiTrash2, FiPlus } from 'react-icons/fi';
import 'bootstrap/dist/css/bootstrap.min.css';

// Custom styles
const avatarAddStyle = {
  background: '#f8f9fa',
  color: '#0d6efd',
  width: '64px',
  height: '64px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto'
};

const cardLogoStyle = {
  border: '1px solid #dee2e6',
  borderRadius: '0.375rem',
  padding: '0.5rem',
  marginRight: '1rem',
  background: '#ffffff',
  width: '60px',
  height: '40px',
  objectFit: 'contain' as const
};

const cardAddStyle = {
  border: '2px dashed #0d6efd',
  height: '100%',
  color: '#0d6efd',
  boxShadow: 'none',
  cursor: 'pointer'
};

const deleteButtonStyle = {
  backgroundColor: '#f8d7da',
  color: '#721c24',
  border: 'none',
  borderRadius: '50%',
  width: '32px',
  height: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const cardCcStyle = {
  border: '1px solid #dee2e6',
  backgroundColor: '#f8f9fa',
  boxShadow: 'none'
};

function MyCards() {
  const data = {
    savedCards: 7
  };

  const [selectedValue, setSelectedValue] = useState('a');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  const handleDelete = () => { };

  return (
    <Card>
      <Card.Header>
        <Card.Title>Cards</Card.Title>
        <Card.Subtitle className="text-muted">{data.savedCards} saved cards</Card.Subtitle>
      </Card.Header>
      <Card.Body>
        <Row className="g-3">
          <Col xs={12} sm={6}>
            <Card style={cardCcStyle} className="p-3">
              <div className="d-flex align-items-center mb-3">
                <img
                  src="/static/images/placeholders/logo/visa.png"
                  alt="Visa"
                  style={cardLogoStyle}
                />
                <div>
                  <h4 className="mb-1 fw-normal">•••• 6879</h4>
                  <small className="text-muted">
                    Expires: <span className="text-dark">12/24</span>
                  </small>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <Form.Check
                  type="radio"
                  id="card-a"
                  name="primary-card"
                  value="a"
                  checked={selectedValue === 'a'}
                  onChange={handleChange}
                  label="Primary"
                />
                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip>Remove this card</Tooltip>}
                >
                  <button
                    style={deleteButtonStyle}
                    onClick={() => handleDelete()}
                    className="btn"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </OverlayTrigger>
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card style={cardCcStyle} className="p-3">
              <div className="d-flex align-items-center mb-3">
                <img
                  src="/static/images/placeholders/logo/mastercard.png"
                  alt="Mastercard"
                  style={cardLogoStyle}
                />
                <div>
                  <h4 className="mb-1 fw-normal">•••• 4634</h4>
                  <small className="text-muted">
                    Expires: <span className="text-dark">6/22</span>
                  </small>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <Form.Check
                  type="radio"
                  id="card-b"
                  name="primary-card"
                  value="b"
                  checked={selectedValue === 'b'}
                  onChange={handleChange}
                  label="Primary"
                />
                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip>Remove this card</Tooltip>}
                >
                  <button
                    style={deleteButtonStyle}
                    onClick={() => handleDelete()}
                    className="btn"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </OverlayTrigger>
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip>Click to add a new card</Tooltip>}
            >
              <Card 
                style={cardAddStyle} 
                className="h-100 d-flex align-items-center justify-content-center p-4"
              >
                <div className="text-center">
                  <div style={avatarAddStyle} className="mb-2">
                    <FiPlus size={32} />
                  </div>
                  <p className="mb-0">Add New Card</p>
                </div>
              </Card>
            </OverlayTrigger>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default MyCards;
