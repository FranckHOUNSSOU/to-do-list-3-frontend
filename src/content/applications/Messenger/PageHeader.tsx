import { Row, Col, Button, Modal, Form } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { FiPlus } from 'react-icons/fi';
import { FcPrevious } from 'react-icons/fc';
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  intituleProjetValidator,
  descriptionProjetValidator,
  date_de_debutProjetValidator,
  date_de_finProjetValidator
} from "./projet";
import Parse from "parse/dist/parse.min.js";
import 'bootstrap/dist/css/bootstrap.min.css';

Parse.initialize("parseBackend");
Parse.serverURL = 'http://localhost:1337/parse'

function AjoutProjet({ show, onClose, onProjetAdded }) {
  const schema = yup.object().shape({
    intituleProjet: intituleProjetValidator,
    descriptionProjet: descriptionProjetValidator,
    date_de_debutProjet: date_de_debutProjetValidator,
    date_de_finProjet: date_de_finProjetValidator,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      intituleProjet: "",
      descriptionProjet: "",
      date_de_debutProjet: null,
      date_de_finProjet: null,
    },
  });

  const ajouterProjet = async (data) => {
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    const dateDebut = new Date(data.date_de_debutProjet);
    dateDebut.setHours(0, 0, 0, 0);

    const dateFin = new Date(data.date_de_finProjet);
    dateFin.setHours(0, 0, 0, 0);

    if (aujourdHui > dateDebut) {
      setError(
        "La date de début de votre projet doit être supérieur ou égale à la date du jour."
      );
      return;
    }
    if (dateDebut > dateFin) {
      setError(
        "La date de début de votre projet doit être antérieure ou égale à la date de fin de votre projet."
      );
      return;
    }
    try {
      const currentUser = Parse.User.current();
      const Projet = Parse.Object.extend("Projet");
      const projet = new Projet();
          
          projet.set("intitule", data.intitule);
          projet.set("description", data.description);
          projet.set("date_de_debut", data.date_de_debut);
          projet.set("date_de_fin", data.date_de_fin);
          projet.set("createdBy", currentUser);
          
          await projet.save();
          
          setSuccess("Projet ajoutée");
          setTimeout(() => {
            setSuccess(" ");
            if (onProjetAdded) onProjetAdded();
            onClose();
            reset();
          }, 1000);
         } catch (err) {
          console.error("Erreur lors de la création:", err);
          setError("Erreur d'enrégistrement du projet");
        } 
      };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal show={show} onHide={handleCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Créer un Projet</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(ajouterProjet)}>
          <Form.Group className="mb-3">
            <Form.Label>Intitulé du projet</Form.Label>
            <Form.Control
              type="text"
              maxLength={25}
              {...register("intituleProjet")}
            />
            <p className="text-danger">{errors.intituleProjet?.message}</p>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description du projet</Form.Label>
            <Form.Control
              as="textarea"
              maxLength={100}
              {...register("descriptionProjet")}
            />
            <p className="text-danger">{errors.descriptionProjet?.message}</p>
          </Form.Group>
          <Form.Group className="mb-3 row">
            <Form.Label className="col-12">Date de début du projet</Form.Label>
            <div className="col-12">
              <Controller
                control={control}
                name="date_de_debutProjet"
                render={({ field }) => (
                  <DatePicker
                    selected={field.value}
                    onChange={field.onChange}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="dd/MM/yyyy  HH:mm"
                    placeholder="Choissisez une date"
                    className="form-control"
                    style={{ width: "100%" }}
                  />
                )}
              />
              <p className="text-danger">
                {errors.date_de_debutProjet?.message}
              </p>
            </div>
          </Form.Group>
          <Form.Group className="mb-3 row">
            <Form.Label className="col-12">Date de fin du projet</Form.Label>
            <div className="col-12">
              <Controller
                control={control}
                name="date_de_finProjet"
                render={({ field }) => (
                  <DatePicker
                    selected={field.value}
                    onChange={field.onChange}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="dd/MM/yyyy  HH:mm"
                    placeholder="Choissisez une date"
                    className="form-control"
                    style={{ width: "100%" }}
                  />
                )}
              />
              <p className="text-danger">{errors.date_de_finProjet?.message}</p>
            </div>
          </Form.Group>
          {error && (
            <div style={{ color: "red", marginBottom: 10 }}>{error}</div>
          )}
          {success && (
            <div style={{ color: "green", marginBottom: 10 }}>{success}</div>
          )}
          <div className="d-flex justify-content-end">
            <Button variant="secondary" onClick={handleCancel} className="me-2">
              <FcPrevious />
              Annuler
            </Button>
            <Button variant="primary" type="submit">
              Enregistrer
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

function PageHeader() {
  const [showAjoutProjetModal, setShowAjoutProjetModal] = useState(false);

  const fetchProjet = () => {
    
    window.location.reload(); 
  };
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

    useEffect(() => {
        userInfo();
      }, []);


  return (
    <Row className="justify-content-between align-items-center">
      <Col>
        <h3 className="mb-2">
          Mes projets
        </h3>
        <p className="text-muted mb-0">
          {user.name}, these are your recent projets
        </p>
      </Col>
      <Col xs="auto">
        <Button
          variant="primary"
          className="mt-2 mt-md-0"
          onClick={() => setShowAjoutProjetModal(true)}
        >
          <FiPlus className="me-2" size={16} />
          Create Projet
        </Button>
      </Col>
      <AjoutProjet
          show={showAjoutProjetModal}
          onClose={() => setShowAjoutProjetModal(false)}
          onProjetAdded={fetchProjet}
        />
    </Row>
  );
}

export default PageHeader;
