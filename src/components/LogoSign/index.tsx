import { Link } from 'react-router-dom';
import { Badge, OverlayTrigger, Tooltip } from 'react-bootstrap';

function Logo() {
  return (
    <OverlayTrigger
      placement="bottom"
      overlay={<Tooltip id="logo-tooltip">Tokyo Free White React Typescript Admin Dashboard</Tooltip>}
    >
      <Link 
        to="/overview" 
        className="d-flex text-decoration-none text-dark fw-bold"
        style={{ width: '53px', margin: '0 auto' }}
      >
        <div className="position-relative">
          <div style={{ width: '52px', height: '38px' }}>
            <div 
              className="position-relative"
              style={{
                background: '#61dafb',
                width: '18px',
                height: '18px',
                borderRadius: '4px',
                transform: 'rotate(45deg)',
                top: '3px',
                left: '17px'
              }}
            >
              <div 
                className="position-absolute"
                style={{
                  content: '""',
                  display: 'block',
                  width: '18px',
                  height: '18px',
                  top: '-1px',
                  right: '-20px',
                  transform: 'rotate(0deg)',
                  borderRadius: '4px',
                  background: '#6c757d'
                }}
              />
              <div 
                className="position-absolute"
                style={{
                  content: '""',
                  display: 'block',
                  width: '18px',
                  height: '18px',
                  background: '#0d6efd',
                  left: '0',
                  top: '20px',
                  transform: 'rotate(0deg)',
                  borderRadius: '4px'
                }}
              />
              <div 
                className="position-absolute"
                style={{
                  width: '16px',
                  height: '16px',
                  top: '12px',
                  left: '12px',
                  zIndex: 5,
                  borderRadius: '4px',
                  background: '#fff'
                }}
              />
            </div>
          </div>
          <Badge 
            bg="success" 
            className="position-absolute"
            style={{ 
              fontSize: '11px', 
              right: '-2px', 
              top: '8px' 
            }}
          >
            2.0
          </Badge>
        </div>
      </Link>
    </OverlayTrigger>
  );
}

export default Logo;
