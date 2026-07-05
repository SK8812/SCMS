import api from "./api";

const dashboardService = {

  async getDashboardStats() {
    const response = await api.get("/reports/user-dashboard");
    return response.data;
  },

  async getRecentComplaints() {
    const response = await api.get("/complaints/my");
    return response.data;
  },

  async getNotifications() {
    const response = await api.get("/notifications");
    return response.data;
  }

};

export default dashboardService;