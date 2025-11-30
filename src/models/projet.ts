export async function createProjet(projetData: {
  intitule: string;
  description: string;
  date_de_debut: Date;
  date_de_fin: Date;
}) {
  const currentUser = Parse.User.current();
  if (!currentUser) {
    throw new Error("Utilisateur non connecté");
  }

  const Projet = Parse.Object.extend("Projet");
  const projet = new Projet();
  
  Projet.set("intitule", projetData.intitule);
  Projet.set("description", projetData.description);
  Projet.set("date_de_debut", projetData.date_de_debut);
  Projet.set("date_de_fin", projetData.date_de_fin);
  Projet.set("createdBy", currentUser);

  try {
    const savedProjet = await projet.save();
    console.log("Tâche créée :", savedProjet.toJSON());
    return savedProjet;
  } catch (error: any) {
    console.error("Erreur lors de la création du projet :", error.message);
    throw error;
  }
}
