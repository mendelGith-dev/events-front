import api from "./api";

class EventService {
  async getEvents() {
    try {
      const response = await api.get("/api/events");
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getEvent(id) {
    try {
      const response = await api.get(`/api/events/${id}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async createEvent(eventData) {
    try {
      const response = await api.post("/api/events", eventData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updateEvent(id, eventData) {
    try {
      const response = await api.put(`/api/events/${id}`, eventData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async deleteEvent(id) {
    try {
      await api.delete(`/api/events/${id}`);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  handleError(error) {
    if (error.response) {
      return error.response.data.message || "Une erreur est survenue.";
    }
    return "Impossible de se connecter au serveur.";
  }
}

export default new EventService();
