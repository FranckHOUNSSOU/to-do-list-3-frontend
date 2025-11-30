import react, {useState, useEffect} from 'react';
import { Button, Col, Row, Container, Form, FloatingLabel, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import Parse from "parse/dist/parse.min.js";

Parse.initialize("parseBackend");
Parse.serverURL = 'http://localhost:1337/parse';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { emailValidator, mot_de_passeValidator } from './validations/users';

function Login(){

    const schema = yup.object().shape({
      email:emailValidator,
      mot_de_passe:mot_de_passeValidator
  });
  
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Vérifier si l'utilisateur est déjà connecté ou afficher un message de succès
  useEffect(() => {
    const token = sessionStorage.getItem('token');
    if (token) {
      navigate('/dashboards/crypto');
    }
    
    // Vérifier si l'utilisateur vient de s'inscrire
    if (searchParams.get('registered') === 'true') {
      setSuccessMessage('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      // Nettoyer l'URL
      navigate('/', { replace: true });
    }
  }, [navigate, searchParams]);

  const {
    register, 
    handleSubmit, 
    formState:{errors}, 
    reset}= useForm({resolver:yupResolver(schema)
    });

  const onSubmit = async (data:any) => {
    console.log('connexion avec:', data);
    try {
      const user = await Parse.User.logIn(data.email, data.mot_de_passe);
      const token = user.getSessionToken();
      
      console.log('Utilisateur connecté:', {
        email: user.get('email'),
        username: user.get('username'),
        firstname: user.get('firstname'),
        lastname: user.get('lastname')
      });
      
      // Stocker les informations dans sessionStorage
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('userId', user.id);
      sessionStorage.setItem('userEmail', user.get('email') || '');
      // Utiliser les vrais noms de champs de MongoDB
      sessionStorage.setItem('userNom', user.get('lastname') || '');
      sessionStorage.setItem('userPrenom', user.get('firstname') || '');
      
      console.log('Données stockées:', {
        token: sessionStorage.getItem('token'),
        email: sessionStorage.getItem('userEmail'),
        nom: sessionStorage.getItem('userNom'),
        prenom: sessionStorage.getItem('userPrenom')
      });
      
      reset();
      navigate('/dashboards/crypto');
    } catch (error:any) {
      setError("Erreur: "+error.message);
    }
  };


    return (
      <Container
        fluid
        className="vh-100 d-flex align-items-center justify-content-center bg-light p-0 m-0"
      >
        <Row className="w-100 h-100 shadow-lg rounded overflow-hidden bg-white">
          <Col
            md={6}
            className="d-none d-md-flex flex-column justify-content-center align-items-center bg-primary text-white p-5 h-100"
          >
            <h2>Bienvenue sur To Do List</h2>
            <p>Pour commencer, connecter-vous à votre compte</p>
          </Col>

          <Col md={6} className="align-items-center p-5 h-100">
            <div className="mb-4 text-end">
              <small>Vous n'avez pas de compte ? </small>
              <Link to="/register" className="ms-2">
                <Button 
                  variant="outline-success" 
                  size="sm"
                >
                  S'inscrire
                </Button>
              </Link>
            </div>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <FloatingLabel label="Email" className="mb-3">
                <Form.Control
                  type="email"
                  placeholder="Entrez votre email"
                  {...register('email')}
                  required
                />
                <p className="text-danger">{errors.email?.message}</p>
              </FloatingLabel>
              {successMessage && (
                <Alert variant="success" className="mt-3">
                  {successMessage}
                </Alert>
              )}
              <FloatingLabel label="Mot de passe" className="mt-3">
                <Form.Control
                  type="password"
                  placeholder="Entrez votre mot de passe"
                  {...register('mot_de_passe')}
                  required
                />
                <p className="text-danger">{errors.mot_de_passe?.message}</p>
              </FloatingLabel>
              {error && (
                <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>
              )}
              <Button className="primary" type="submit">
                Se Connecter
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    );
};
export default Login;






