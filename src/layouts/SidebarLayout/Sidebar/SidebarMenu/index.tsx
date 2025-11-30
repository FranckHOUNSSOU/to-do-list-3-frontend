import { useContext } from 'react';
import { NavLink as RouterLink } from 'react-router-dom';
import { Nav } from 'react-bootstrap';
import { SidebarContext } from 'src/contexts/SidebarContext';
import { 
  FaSun, 
  FaComments, 
  FaTable, 
  FaUser, 
  FaCog 
} from 'react-icons/fa';

function SidebarMenu() {
  const { closeSidebar } = useContext(SidebarContext);

  return (
    <div className="sidebar-menu p-3">
      {/* Dashboards Section */}
      <div className="mb-4">
        <h6 className="text-uppercase text-white small mb-3 px-2">
          Dashboards
        </h6>
        <Nav className="flex-column">
          <Nav.Link
            as={RouterLink}
            to="/dashboards/crypto"
            onClick={closeSidebar}
            className="d-flex align-items-center py-2 px-3 text-light sidebar-nav-link"
          >
            <FaSun className="me-3" size={18} />
            Mes tâches
          </Nav.Link>
          <Nav.Link
            as={RouterLink}
            to="/dashboards/messenger"
            onClick={closeSidebar}
            className="d-flex align-items-center py-2 px-3 text-light sidebar-nav-link"
          >
            <FaComments className="me-3" size={18} />
            Mes projets
          </Nav.Link>
        </Nav>
      </div>

      {/* Shared Section */}
      <div className="mb-4">
        <h6 className="text-uppercase text-white small mb-3 px-2">
          Partagés avec moi
        </h6>
        <Nav className="flex-column">
          <Nav.Link
            as={RouterLink}
            to="/management/transactions"
            onClick={closeSidebar}
            className="d-flex align-items-center py-2 px-3 text-light sidebar-nav-link"
          >
            <FaTable className="me-3" size={18} />
            Projets
          </Nav.Link>
        </Nav>
      </div>

      {/* Accounts Section */}
      <div className="mb-4">
        <h6 className="text-uppercase text-white small mb-3 px-2">
          Accounts
        </h6>
        <Nav className="flex-column">
          <Nav.Link
            as={RouterLink}
            to="/management/profile/details"
            onClick={closeSidebar}
            className="d-flex align-items-center py-2 px-3 text-light sidebar-nav-link"
          >
            <FaUser className="me-3" size={18} />
            User Profile
          </Nav.Link>
          <Nav.Link
            as={RouterLink}
            to="/management/profile/settings"
            onClick={closeSidebar}
            className="d-flex align-items-center py-2 px-3 text-light sidebar-nav-link"
          >
            <FaCog className="me-3" size={18} />
            Notifications
          </Nav.Link>
        </Nav>
      </div>
    </div>
  );
}

export default SidebarMenu;
