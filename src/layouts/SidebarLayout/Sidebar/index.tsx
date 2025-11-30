
import { useContext, useState } from 'react';
import { Offcanvas, Button } from 'react-bootstrap';
import SidebarMenu from './SidebarMenu';
import Logo from 'src/components/LogoSign';
import { SidebarContext } from 'src/contexts/SidebarContext';


function Sidebar() {
  const { sidebarToggle, toggleSidebar } = useContext(SidebarContext);
  const [show, setShow] = useState(false);
  const closeSidebar = () => {
    toggleSidebar();
    setShow(false);
  };

  return (
    <>
      <div
        style={{
          width: 260,
          minWidth: 260,
          color: '#fff',
          position: 'fixed',
          zIndex: 7,
          height: '100%',
          paddingBottom: 68,
          background: '#222'
        }}
      >
        <div style={{ marginTop: 24 }}>
          <div style={{ marginLeft: 16, marginRight: 16, width: 52 }}>
            <Logo />
          </div>
        </div>
        <hr style={{ margin: '24px 16px', background: 'rgba(255,255,255,0.1)' }} />
        <SidebarMenu />
        <hr style={{ background: 'rgba(255,255,255,0.1)' }} />
        <div style={{ padding: 16 }}>
          <Button
            variant="danger"
            size="sm"
            style={{ width: '100%' }}
            onClick={() => {
              localStorage.clear();
              window.location.href = '/';
            }}
          >
            Déconnexion
          </Button>
        </div>
      </div>
      <Offcanvas show={sidebarToggle} onHide={closeSidebar} placement="start" style={{ width: 260, background: '#222', color: '#fff' }}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <Logo />
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <SidebarMenu />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default Sidebar;
