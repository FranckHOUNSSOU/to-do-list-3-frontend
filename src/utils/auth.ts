import Parse from "parse/dist/parse.min.js";

// Configuration Parse
Parse.initialize("parseBackend");
Parse.serverURL = 'http://localhost:1337/parse';

export class AuthService {
  // Connexion utilisateur
  static async login(email: string, password: string) {
    try {
      const user = await Parse.User.logIn(email, password);
      const token = user.getSessionToken();
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('userId', user.id);
      // Stocker les données utilisateur
      sessionStorage.setItem('userEmail', user.get('email'));
      sessionStorage.setItem('userNom', user.get('nom'));
      sessionStorage.setItem('userPrenom', user.get('prenom'));
      return { success: true, user, token };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return { success: false, error: error.message };
    }
  }

  // Déconnexion
  static async logout() {
    try {
      await Parse.User.logOut();
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('userId');
      sessionStorage.removeItem('userEmail');
      sessionStorage.removeItem('userNom');
      sessionStorage.removeItem('userPrenom');
      return { success: true };
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
      return { success: false, error: error.message };
    }
  }

  // Vérifier si l'utilisateur est connecté
  static isAuthenticated(): boolean {
    const token = sessionStorage.getItem('token');
    return !!token;
  }

  // Obtenir l'utilisateur actuel
  static getCurrentUser() {
    const currentUser = Parse.User.current();
    if (currentUser) {
      return currentUser;
    }
    
    // Si pas d'utilisateur Parse, essayer de restaurer depuis sessionStorage
    const token = sessionStorage.getItem('token');
    if (token) {
      // Créer un objet utilisateur temporaire avec les données stockées
      return {
        id: sessionStorage.getItem('userId'),
        get: (key: string) => {
          switch(key) {
            case 'email': return sessionStorage.getItem('userEmail');
            case 'nom': return sessionStorage.getItem('userNom');
            case 'prenom': return sessionStorage.getItem('userPrenom');
            default: return null;
          }
        }
      };
    }
    
    return null;
  }

  // Obtenir le token actuel
  static getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  // Vérifier la validité du token
  static async validateToken(): Promise<boolean> {
    try {
      const token = sessionStorage.getItem('token');
      const userId = sessionStorage.getItem('userId');
      
      if (!token || !userId) return false;
      
      // Restaurer la session Parse
      await Parse.User.become(token);
      const currentUser = Parse.User.current();
      
      if (!currentUser) return false;
      
      // Vérifier que l'utilisateur existe toujours
      await currentUser.fetch();
      return true;
    } catch (error) {
      console.error('Token invalide:', error);
      this.logout();
      return false;
    }
  }

  // Inscription d'un nouvel utilisateur
  static async register(email: string, password: string, nom: string, prenom: string) {
    try {
      const user = new Parse.User();
      user.set("username", email);
      user.set("email", email);
      user.set("password", password);
      user.set("nom", nom);
      user.set("prenom", prenom);
      
      const newUser = await user.signUp();
      const token = newUser.getSessionToken();
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('userId', newUser.id);
      
      return { success: true, user: newUser, token };
    } catch (error) {
      console.error("Erreur d'inscription:", error);
      return { success: false, error: error.message };
    }
  }
}

export default AuthService;
