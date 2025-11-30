import { useState, useRef } from 'react';
import {
  Button,
  Dropdown,
  ListGroup
} from 'react-bootstrap';
import { FiTrash2, FiMoreVertical } from 'react-icons/fi';
import 'bootstrap/dist/css/bootstrap.min.css';

// Custom styles
const errorButtonStyle = {
  backgroundColor: '#dc3545',
  borderColor: '#dc3545',
  color: '#ffffff'
};

function BulkActions() {
  const [onMenuOpen, menuOpen] = useState<boolean>(false);
  const moreRef = useRef<HTMLButtonElement | null>(null);

  const openMenu = (): void => {
    menuOpen(true);
  };

  const closeMenu = (): void => {
    menuOpen(false);
  };

  return (
    <div className="d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center">
        <h6 className="text-muted me-2 mb-0">
          Bulk actions:
        </h6>
        <Button
          style={errorButtonStyle}
          size="sm"
          className="d-flex align-items-center"
        >
          <FiTrash2 className="me-1" size={14} />
          Delete
        </Button>
      </div>
      
      <Dropdown>
        <Dropdown.Toggle
          variant="outline-primary"
          size="sm"
          className="d-flex align-items-center"
        >
          <FiMoreVertical size={16} />
        </Dropdown.Toggle>
        
        <Dropdown.Menu>
          <Dropdown.Item>
            Bulk delete selected
          </Dropdown.Item>
          <Dropdown.Item>
            Bulk edit selected
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}

export default BulkActions;
