import api from "./api";

class AuthService {
  async login(email, password) {
    try {
      const response = await api.post("/api/login", { email, password });
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async register(name, email, password, password_confirmation) {
    try {
      const response = await api.post("/api/users", {
        name,
        email,
        password,
        password_confirmation,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  getCurrentUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }

  getToken() {
    return localStorage.getItem("token");
  }

  handleError(error) {
    if (error.response) {
      return error.response.data.message || "Une erreur est survenue.";
    }
    return "Impossible de se connecter au serveur.";
  }
}

export default new AuthService();
