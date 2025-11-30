import React, { useState } from 'react';
import { Button, Col, Row, Container, Form, FloatingLabel, Alert, Card } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate, Link } from 'react-router-dom';
import { registrationSchema } from './validations/registration';
import Parse from 'parse/dist/parse.min.js';

Parse.initialize("parseBackend");
Parse.serverURL = 'http://localhost:1337/parse';

const Register = () => {
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(registrationSchema)
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setError('');
    
    try {
      // Create new Parse User
      const user = new Parse.User();
      user.set('username', data.email); // Using email as username
      user.set('email', data.email);
      user.set('password', data.mot_de_passe);
      user.set('prenom', data.prenom);
      user.set('nom', data.nom);

      // Handle profile photo upload if exists
      if (data.photo && data.photo.length > 0) {
        const file = data.photo[0];
        const parseFile = new Parse.File(file.name, file);
        await parseFile.save();
        user.set('photo', parseFile);
      }

      // Sign up the user
      const newUser = await user.signUp();
      console.log('User registered successfully!', newUser);
      
      // Redirect to login page with success message
      navigate('/?registered=true');
      reset();
    } catch (error) {
      console.error('Error while signing up user', error);
      setError(error.message || 'Une erreur est survenue lors de l\'inscription');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6} xl={5}>
          <Card className="shadow">
            <Card.Body className="p-5">
              <div className="text-center mb-4">
                <h2>Créer un compte</h2>
                <p className="text-muted">Remplissez le formulaire pour vous inscrire</p>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                  <Col md={6}>
                    <FloatingLabel controlId="prenom" label="Prénom" className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Entrez votre prénom"
                        isInvalid={!!errors.prenom}
                        {...register('prenom')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.prenom?.message}
                      </Form.Control.Feedback>
                    </FloatingLabel>
                  </Col>
                  <Col md={6}>
                    <FloatingLabel controlId="nom" label="Nom" className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Entrez votre nom"
                        isInvalid={!!errors.nom}
                        {...register('nom')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.nom?.message}
                      </Form.Control.Feedback>
                    </FloatingLabel>
                  </Col>
                </Row>

                <FloatingLabel controlId="email" label="Email" className="mb-3">
                  <Form.Control
                    type="email"
                    placeholder="nom@exemple.com"
                    isInvalid={!!errors.email}
                    {...register('email')}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                <FloatingLabel controlId="mot_de_passe" label="Mot de passe" className="mb-3">
                  <Form.Control
                    type="password"
                    placeholder="Créez un mot de passe"
                    isInvalid={!!errors.mot_de_passe}
                    {...register('mot_de_passe')}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.mot_de_passe?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                <FloatingLabel controlId="confirmPassword" label="Confirmez le mot de passe" className="mb-3">
                  <Form.Control
                    type="password"
                    placeholder="Confirmez votre mot de passe"
                    isInvalid={!!errors.confirmPassword}
                    {...register('confirmPassword')}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.confirmPassword?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                <Form.Group controlId="photo" className="mb-4">
                  <Form.Label>Photo de profil (optionnel)</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    isInvalid={!!errors.photo}
                    {...register('photo')}
                  />
                  <Form.Text className="text-muted">
                    Formats acceptés: JPG, PNG (max 2MB)
                  </Form.Text>
                  {errors.photo && (
                    <Form.Control.Feedback type="invalid">
                      {errors.photo.message}
                    </Form.Control.Feedback>
                  )}
                </Form.Group>

                <Button 
                  variant="primary" 
                  type="submit" 
                  className="w-100 py-2 mb-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Inscription en cours...' : 'S\'inscrire'}
                </Button>

                <div className="text-center">
                  <p className="mb-0">
                    Vous avez déjà un compte ?{' '}
                    <Link to="/" className="text-decoration-none">
                      Connectez-vous
                    </Link>
                  </p>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
