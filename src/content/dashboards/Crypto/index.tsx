import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form,Modal } from "react-bootstrap";
import { FaUser, FaFilter, FaEdit, FaTrash, FaArrowLeft } from "react-icons/fa";
import { format } from "date-fns";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { intituleValidator, descriptionValidator, date_de_debutValidator,date_de_finValidator} from "./task";
import Parse from "parse/dist/parse.min.js";
import DataTable from 'react-data-table-component';
import Footer from 'src/components/Footer';

Parse.initialize("parseBackend");
Parse.serverURL = 'http://localhost:1337/parse'


function AjoutTache({ show, onClose, onTaskAdded }) {
  const schema = yup.object().shape({
    intitule: intituleValidator,
    description: descriptionValidator,
    date_de_debut: date_de_debutValidator,
    date_de_fin: date_de_finValidator,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      intitule: "",
      description: "",
      date_de_debut: null,
      date_de_fin: null,
    },
  });

  const ajouterTache = async (data:any) => {
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    const dateDebut = new Date(data.date_de_debut);
    dateDebut.setHours(0, 0, 0, 0);

    const dateFin = new Date(data.date_de_fin);
    dateFin.setHours(0, 0, 0, 0);

    if (aujourdHui > dateDebut) {
      setError(
        "La date de début doit être supérieur ou égale à la date du jour."
      );
      return;
    }
    if (dateDebut > dateFin) {
      setError(
        "La date de début doit être antérieure ou égale à la date de fin."
      );
      return;
    }
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        setError("Utilisateur non connecté");
        return;
      }
      
      const Tache = Parse.Object.extend("Tache");
      const tache = new Tache();
      
      tache.set("intitule", data.intitule);
      tache.set("description", data.description);
      tache.set("date_de_debut", new Date(data.date_de_debut));
      tache.set("date_de_fin", new Date(data.date_de_fin));
      tache.set("createdBy", Parse.User.current());
      
      await tache.save();
      
      setSuccess("Tâche ajoutée");
      setTimeout(() => {
        setSuccess("");
        if (onTaskAdded) onTaskAdded();
        onClose();
        reset();
      }, 1000);
    } catch (err) {
      console.error("Erreur lors de la création:", err);
      setError("Erreur d'enrégistrement de la tâche");
    }
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal show={show} onHide={handleCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Ajouter une tâche</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(ajouterTache)}>
          <Form.Group className="mb-3">
            <Form.Label>Intitulé</Form.Label>
            <Form.Control
              type="text"
              maxLength={25}
              {...register("intitule")}
            />
            <p className="text-danger">{errors.intitule?.message}</p>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              maxLength={100}
              {...register("description")}
            />
            <p className="text-danger">{errors.description?.message}</p>
          </Form.Group>
          <Form.Group className="mb-3 row">
            <Form.Label className="col-12">Date de début</Form.Label>
            <div className="col-12">
              <Controller
                control={control}
                name="date_de_debut"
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
              <p className="text-danger">{errors.date_de_debut?.message}</p>
            </div>
          </Form.Group>
          <Form.Group className="mb-3 row">
            <Form.Label className="col-12">Date de fin</Form.Label>
            <div className="col-12">
              <Controller
                control={control}
                name="date_de_fin"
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
              <p className="text-danger">{errors.date_de_fin?.message}</p>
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
                <FaArrowLeft className="me-1" />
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

function EditTache({ show, onClose, task, onTaskUpdated }) {
  const schema = yup.object().shape({
    intitule: intituleValidator,
    description: descriptionValidator,
    date_de_debut: date_de_debutValidator,
    date_de_fin: date_de_finValidator,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      intitule: "",
      description: "",
      date_de_debut: null,
      date_de_fin: null,
    },
  });

  useEffect(() => {
    if (task) {
      reset({
        intitule: task.get('intitule') || "",
        description: task.get('description') || "",
        date_de_debut: task.get('date_de_debut') ? new Date(task.get('date_de_debut')) : null,
        date_de_fin: task.get('date_de_fin') ? new Date(task.get('date_de_fin')) : null,
      });
    }
  }, [task, reset]);

  const editTache = async (data) => {
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    const dateDebut = new Date(data.date_de_debut);
    dateDebut.setHours(0, 0, 0, 0);

    const dateFin = new Date(data.date_de_fin);
    dateFin.setHours(0, 0, 0, 0);

    if (aujourdHui > dateDebut) {
      setError(
        "La date de début doit être supérieur ou égale à la date du jour."
      );
      return;
    }
    if (dateDebut > dateFin) {
      setError(
        "La date de début doit être antérieure ou égale à la date de fin."
      );
      return;
    }
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        setError("Utilisateur non connecté");
        return;
      }

      
    
      const Tache = Parse.Object.extend("Tache");
      const query = new Parse.Query(Tache);
      const tacheToUpdate = await query.get(task.id);
      
    
      tacheToUpdate.set("intitule", data.intitule);
      tacheToUpdate.set("description", data.description);
      tacheToUpdate.set("date_de_debut", new Date(data.date_de_debut));
      tacheToUpdate.set("date_de_fin", new Date(data.date_de_fin));
      
     
      await tacheToUpdate.save();
      
      setSuccess("Tâche modifiée");
      setTimeout(() => {
        setSuccess("");
        if (onTaskUpdated) onTaskUpdated();
        onClose();
        reset();
      }, 1000);
    } catch (err) {
      console.error("Erreur lors de la modification:", err);
      setError("Erreur lors de la modification de la tâche");
    }
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal show={show} onHide={handleCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Modifier la tâche</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(editTache)}>
          <Form.Group className="mb-3">
            <Form.Label>Intitulé</Form.Label>
            <Form.Control
              type="text"
              maxLength={25}
              {...register("intitule")}
            />
            <p className="text-danger">{errors.intitule?.message}</p>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              maxLength={100}
              {...register("description")}
            />
            <p className="text-danger">{errors.description?.message}</p>
          </Form.Group>
          <Form.Group className="mb-3 row">
            <Form.Label className="col-12">Date de début</Form.Label>
            <div className="col-12">
              <Controller
                control={control}
                name="date_de_debut"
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
              <p className="text-danger">{errors.date_de_debut?.message}</p>
            </div>
          </Form.Group>
          <Form.Group className="mb-3 row">
            <Form.Label className="col-12">Date de fin</Form.Label>
            <div className="col-12">
              <Controller
                control={control}
                name="date_de_fin"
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
              <p className="text-danger">{errors.date_de_fin?.message}</p>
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
              <FaArrowLeft className="me-1" />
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

function DashboardCrypto() {
  const [showAjoutModal, setShowAjoutModal] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");

  const [showEditModal, setShowEditModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  
  const [emailUserConnect, setEmailUserConnect] = useState("");
  const [nomUserConnect, setNomUserConnect] = useState("");
  const [prenomUserConnect, setPrenomUserConnect] = useState("");

  const handleEditTask = (row: any) => {
    setEditTask(row);
    setShowEditModal(true);
  };

  const fetchTasksData = async () => {
    setLoading(true);
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        console.error("Token manquant");
        setLoading(false);
        return;
      }


      
      const Tache = Parse.Object.extend("Tache");
      const query = new Parse.Query(Tache);
      query.equalTo("createdBy", Parse.User.current());
      
      const results = await query.find();
      setTasks(results);
    } catch (error) {
      console.error("Erreur lors de la récupération des tâches:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteTaskHandler = async (taskId) => {
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        console.error("Token manquant");
        return;
      }

      const Tache = Parse.Object.extend("Tache");
      const query = new Parse.Query(Tache);
      query.equalTo("createdBy", Parse.User.current());
      const tacheToDelete = await query.get(taskId);
      
      await tacheToDelete.destroy();
      fetchTasksData();
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
    }
  };

  const getTaskStatus = (dateDebut, dateFin) => {
    const now = new Date();
    const debut = new Date(dateDebut);
    const fin = new Date(dateFin);
    
    if (now < debut) {
      return { text: 'En attente', variant: 'warning' };
    } else if (now >= debut && now <= fin) {
      return { text: 'En cours', variant: 'primary' };
    } else {
      return { text: 'Terminé', variant: 'success' };
    }
  };

  const columns = [
    {
      name: 'Intitulé',
      cell: (row: any) => (
        <div className="fw-bold text-dark">{row.get('intitule')}</div>
      ),
      sortable: true,
      width: '200px',
    },
    {
      name: 'Description',
      cell: (row: any) => (
        <div className="text-muted">{row.get('description')}</div>
      ),
      sortable: true,
      width: '250px',
    },
    {
      name: 'Date de début',
      cell: (row: any) => (
        <div>
          {row.get('date_de_debut') ? format(new Date(row.get('date_de_debut')), 'dd/MM/yyyy HH:mm') : 'N/A'}
        </div>
      ),
      sortable: true,
      width: '200px',
    },
    {
      name: 'Date de fin',
      cell: (row: any) => (
        <div>
          {row.get('date_de_fin') ? format(new Date(row.get('date_de_fin')), 'dd/MM/yyyy HH:mm') : 'N/A'}
        </div>
      ),
      sortable: true,
      width: '200px',
    },
    {
      name: 'Statut',
      cell: (row: any) => {
        const status = getTaskStatus(row.get('date_de_debut'), row.get('date_de_fin'));
        return (
          <span className={`badge bg-${status.variant} px-3 py-2`}>
            {status.text}
          </span>
        );
      },
      sortable: true,
      center: true,
      width: '100px',
    },
    {
      name: 'Actions',
      cell: (row: any) => (
        <div className="d-flex gap-1">
          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => handleEditTask(row)}
            title="Modifier"
            className="d-flex align-items-center justify-content-center"
            style={{ width: '32px', height: '32px' }}
          >
            <FaEdit size={16} />
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => deleteTaskHandler(row.id)}
            title="Supprimer"
            className="d-flex align-items-center justify-content-center"
            style={{ width: '32px', height: '32px' }}
          >
            <FaTrash size={16} />
          </Button>
        </div>
      ),
      center: true,
      width: '100px',
    },
  ];

  
  useEffect(() => {
    setEmailUserConnect(sessionStorage.getItem("userEmail") || "");
    setNomUserConnect(sessionStorage.getItem("userNom") || "");
    setPrenomUserConnect(sessionStorage.getItem("userPrenom") || "");
    fetchTasksData();
  }, []);

  const filteredTasks = tasks.filter(task => {
    if (filterStatus === "All") return true;
    const status = getTaskStatus(task.get('date_de_debut'), task.get('date_de_fin'));
    return status.text === filterStatus;
  });

  const customStyles = {
    table: {
      style: {
        backgroundColor: '#ffffff',
      },
    },
    headRow: {
      style: {
        backgroundColor: '#f8f9fa',
        borderBottom: '2px solid #dee2e6',
        minHeight: '52px',
      },
    },
    headCells: {
      style: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#495057',
        paddingLeft: '16px',
        paddingRight: '16px',
      },
    },
    rows: {
      style: {
        fontSize: '14px',
        minHeight: '60px',
        '&:hover': {
          backgroundColor: '#f8f9fa',
        },
      },
    },
    cells: {
      style: {
        paddingLeft: '16px',
        paddingRight: '16px',
      },
    },
  };

  return (
    <>
    <div className="d-flex flex-column flex-md-row vh-100 bg-light">
      <Container fluid className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Button variant="primary" onClick={() => setShowAjoutModal(true)}>
            Ajouter une tâche
          </Button>
        </div>
        <Row className="g-4">
          <Col xs={12}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-0">
                <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
                  <h5 className="mb-0 fw-bold">Mes Tâches</h5>
                  <div className="d-flex align-items-center gap-2">
                    <FaFilter className="text-muted" size={14} />
                    <Form.Select 
                      size="sm" 
                      value={filterStatus} 
                      onChange={(e) => setFilterStatus(e.target.value)}
                      style={{ width: '120px' }}
                    >
                      <option value="All">Tout</option>
                      <option value="En attente">En attente</option>
                      <option value="En cours">En cours</option>
                      <option value="Terminé">Terminé</option>
                    </Form.Select>
                  </div>
                </div>
                <DataTable
                  columns={columns}
                  data={filteredTasks}
                  pagination
                  highlightOnHover
                  responsive
                  noDataComponent="Aucune tâche trouvée"
                  customStyles={customStyles}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <AjoutTache
        show={showAjoutModal}
        onClose={() => setShowAjoutModal(false)}
        onTaskAdded={fetchTasksData}
      />
      <EditTache
          show={showEditModal}
          onClose={() => setShowEditModal(false)}
          task={editTask}
          onTaskUpdated={fetchTasksData}
        />
    </div>
    <Footer />
    </>
  );
}

export default DashboardCrypto;
