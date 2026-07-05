import api from "./api";

/**
 * Create Complaint
 */
export const createComplaint = async (complaintData) => {
  const response = await api.post("/complaints", complaintData);
  return response.data;
};

/**
 * Get Logged In User Complaints
 */
export const getMyComplaints = async () => {
  const response = await api.get("/complaints/my");
  return response.data;
};

/**
 * Get Complaint By ID
 */
export const getComplaintById = async (id) => {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
};

/**
 * Update Complaint
 */
export const updateComplaint = async (id, complaintData) => {
  const response = await api.put(`/complaints/${id}`, complaintData);
  return response.data;
};

/**
 * Delete Complaint
 */
export const deleteComplaint = async (id) => {
  const response = await api.delete(`/complaints/${id}`);
  return response.data;
};