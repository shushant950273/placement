import api from "./client";

export const adminApi = {
  getDrives: async () => (await api.get("/admin/drives")).data,
  createDrive: async (payload) => (await api.post("/admin/drives", payload)).data,
  updateDrive: async (id, payload) => (await api.put(`/admin/drives/${id}`, payload)).data,
  deleteDrive: async (id) => (await api.delete(`/admin/drives/${id}`)).data,
  getStudents: async () => (await api.get("/admin/students")).data,
  getCompanies: async () => (await api.get("/admin/companies")).data,
  approveCompany: async (companyUserId, isApproved = true) =>
    (await api.put("/admin/approve-company", { companyUserId, isApproved })).data,
  getStats: async () => (await api.get("/admin/stats")).data,
};

