import Parse from "parse/dist/parse.min.js";

export async function updateTask(taskId: string, updates: { 
  intitule?: string; 
  description?: string; 
  date_de_debut?: Date;
  date_de_fin?: Date;
}) {
  const currentUser = Parse.User.current();
  if (!currentUser) {
    throw new Error("Utilisateur non connecté");
  }

  const Tache = Parse.Object.extend("Tache");
  const query = new Parse.Query(Tache);

  try {
    const task = await query.get(taskId);

    // Vérifier que la tâche appartient à l'utilisateur connecté (optionnel selon votre logique métier)
    // const createdBy = task.get("createdBy");
    // if (createdBy && createdBy.id !== currentUser.id) {
    //   throw new Error("Vous n'avez pas la permission de modifier cette tâche.");
    // }

    // Appliquer les mises à jour
    if (updates.intitule !== undefined) task.set("intitule", updates.intitule);
    if (updates.description !== undefined) task.set("description", updates.description);
    if (updates.date_de_debut !== undefined) task.set("date_de_debut", updates.date_de_debut);
    if (updates.date_de_fin !== undefined) task.set("date_de_fin", updates.date_de_fin);

    const updatedTask = await task.save();
    console.log("Tâche modifiée :", updatedTask.toJSON());
    return updatedTask;
  } catch (error: any) {
    console.error("Erreur lors de la modification de la tâche :", error.message);
    throw error;
  }
}

export async function createTask(taskData: {
  intitule: string;
  description: string;
  date_de_debut: Date;
  date_de_fin: Date;
}) {
  const currentUser = Parse.User.current();
  if (!currentUser) {
    throw new Error("Utilisateur non connecté");
  }

  const Tache = Parse.Object.extend("Tache");
  const tache = new Tache();
  
  tache.set("intitule", taskData.intitule);
  tache.set("description", taskData.description);
  tache.set("date_de_debut", taskData.date_de_debut);
  tache.set("date_de_fin", taskData.date_de_fin);
  tache.set("createdBy", currentUser);

  try {
    const savedTask = await tache.save();
    console.log("Tâche créée :", savedTask.toJSON());
    return savedTask;
  } catch (error: any) {
    console.error("Erreur lors de la création de la tâche :", error.message);
    throw error;
  }
}

export async function deleteTask(taskId: string) {
  const currentUser = Parse.User.current();
  if (!currentUser) {
    throw new Error("Utilisateur non connecté");
  }

  const Tache = Parse.Object.extend("Tache");
  const query = new Parse.Query(Tache);

  try {
    const task = await query.get(taskId);
    
    // Vérifier que la tâche appartient à l'utilisateur connecté (optionnel)
    // const createdBy = task.get("createdBy");
    // if (createdBy && createdBy.id !== currentUser.id) {
    //   throw new Error("Vous n'avez pas la permission de supprimer cette tâche.");
    // }

    await task.destroy();
    console.log("Tâche supprimée avec succès");
    return true;
  } catch (error: any) {
    console.error("Erreur lors de la suppression de la tâche :", error.message);
    throw error;
  }
}

export async function fetchTasks() {
  const currentUser = Parse.User.current();
  if (!currentUser) {
    throw new Error("Utilisateur non connecté");
  }

  const Tache = Parse.Object.extend("Tache");
  const query = new Parse.Query(Tache);
  
  // Optionnel : filtrer par utilisateur
  // query.equalTo("createdBy", currentUser);

  try {
    const results = await query.find();
    console.log("Tâches récupérées :", results.length);
    return results;
  } catch (error: any) {
    console.error("Erreur lors de la récupération des tâches :", error.message);
    throw error;
  }
}
