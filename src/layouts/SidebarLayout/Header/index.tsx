import { useContext } from 'react';
import { Navbar, Container, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { FaBars, FaTimes } from 'react-icons/fa';
import { SidebarContext } from 'src/contexts/SidebarContext';
import HeaderButtons from './Buttons';
import HeaderUserbox from './Userbox';
import HeaderMenu from './Menu';

function Header() {
  const { sidebarToggle, toggleSidebar } = useContext(SidebarContext);

  return (
    <Navbar 
      bg="white" 
      className="shadow-sm border-bottom fixed-top px-3"
      style={{
        height: '70px',
        zIndex: 1030,
        backdropFilter: 'blur(10px)',
        backgroundColor: 'rgba(255, 255, 255, 0.95) !important'
      }}
    >
      <Container fluid className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <HeaderMenu />
        </div>
        
        <div className="d-flex align-items-center gap-3">
          <HeaderButtons />
          <HeaderUserbox />
          
          <div className="d-lg-none">
            <OverlayTrigger
              placement="bottom"
              overlay={<Tooltip id="toggle-menu">Toggle Menu</Tooltip>}
            >
              <Button
                variant="outline-primary"
                size="sm"
                onClick={toggleSidebar}
                className="border-0"
              >
                {!sidebarToggle ? <FaBars /> : <FaTimes />}
              </Button>
            </OverlayTrigger>
          </div>
        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
