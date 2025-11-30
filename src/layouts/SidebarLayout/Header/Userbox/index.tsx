import { useRef, useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Dropdown, Image, Button } from 'react-bootstrap';
import { FaUser, FaBell, FaSignOutAlt, FaChevronDown } from 'react-icons/fa';

function HeaderUserbox() {
  const navigate = useNavigate();
  const [emailUserConnect, setEmailUserConnect] = useState("");
  const [nomUserConnect, setNomUserConnect] = useState("");
  const [prenomUserConnect, setPrenomUserConnect] = useState("");

  const userInfo = async () => {
      try {
        setEmailUserConnect(sessionStorage.getItem("userEmail") || "");
        setNomUserConnect(sessionStorage.getItem("userNom") || "");
        setPrenomUserConnect(sessionStorage.getItem("userPrenom") || "");
        
        console.log("Données utilisateur:", {
          email: sessionStorage.getItem("userEmail"),
          nom: sessionStorage.getItem("userNom"),
          prenom: sessionStorage.getItem("userPrenom")
        });
      } catch {
        console.error("erreur lors de la récupération des info du user");
      }
    };

  const user = {
    name: prenomUserConnect +" "+nomUserConnect,
    avatar: '/static/images/avatars/1.jpg',
    jobtitle: emailUserConnect
  };

  const handleLogout = async (): Promise<void> => {
    sessionStorage.clear();
    window.location.href = '/';
  };

  useEffect(() => {
    userInfo();
  }, []);

  return (
    <Dropdown align="end">
      <Dropdown.Toggle 
        variant="link" 
        id="dropdown-user" 
        className="d-flex align-items-center text-decoration-none p-2 border-0 bg-transparent"
      >
        <Image 
          src={user.avatar} 
          alt={user.name}
          width={40} 
          height={40} 
          roundedCircle 
          className="me-2"
        />
        <div className="d-none d-md-block text-start">
          <div className="fw-bold text-dark">{user.name}</div>
          <small className="text-muted">{user.jobtitle}</small>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className="shadow border-0" style={{ minWidth: '250px' }}>
        <Dropdown.Item as={NavLink} to="/management/profile/details" className="py-2">
          <FaUser className="me-2" />
          Mon Profil
        </Dropdown.Item>
        
        <Dropdown.Item as={NavLink} to="/management/profile/settings" className="py-2">
          <FaBell className="me-2" />
          Notifications
        </Dropdown.Item>

        <Dropdown.Item onClick={handleLogout} className="py-2 text-danger">
          <FaSignOutAlt className="me-2" />
          Déconnexion
        </Dropdown.Item> 
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default HeaderUserbox;
