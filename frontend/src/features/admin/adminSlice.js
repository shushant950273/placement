import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminApi } from "../../api/adminApi";

export const fetchAdminStats = createAsyncThunk("admin/fetchStats", async () => {
  return await adminApi.getStats();
});

export const fetchAdminDrives = createAsyncThunk("admin/fetchDrives", async () => {
  return await adminApi.getDrives();
});

export const createAdminDrive = createAsyncThunk("admin/createDrive", async (payload) => {
  return await adminApi.createDrive(payload);
});

export const updateAdminDrive = createAsyncThunk("admin/updateDrive", async ({ id, payload }) => {
  return await adminApi.updateDrive(id, payload);
});

export const deleteAdminDrive = createAsyncThunk("admin/deleteDrive", async (id) => {
  await adminApi.deleteDrive(id);
  return id;
});

export const fetchAdminStudents = createAsyncThunk("admin/fetchStudents", async () => {
  return await adminApi.getStudents();
});

export const fetchAdminCompanies = createAsyncThunk("admin/fetchCompanies", async () => {
  return await adminApi.getCompanies();
});

export const setCompanyApproval = createAsyncThunk(
  "admin/setCompanyApproval",
  async ({ companyUserId, isApproved }) => {
    return await adminApi.approveCompany(companyUserId, isApproved);
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    stats: null,
    drives: [],
    students: [],
    companies: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type.startsWith("admin/") && action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.startsWith("admin/") && action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.error?.message || "Request failed";
        }
      )
      .addCase(fetchAdminStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchAdminDrives.fulfilled, (state, action) => {
        state.loading = false;
        state.drives = action.payload;
      })
      .addCase(createAdminDrive.fulfilled, (state, action) => {
        state.loading = false;
        state.drives = [action.payload, ...state.drives];
      })
      .addCase(updateAdminDrive.fulfilled, (state, action) => {
        state.loading = false;
        state.drives = state.drives.map((d) => (d._id === action.payload._id ? action.payload : d));
      })
      .addCase(deleteAdminDrive.fulfilled, (state, action) => {
        state.loading = false;
        state.drives = state.drives.filter((d) => d._id !== action.payload);
      })
      .addCase(fetchAdminStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(fetchAdminCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = action.payload;
      })
      .addCase(setCompanyApproval.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = state.companies.map((c) =>
          c._id === action.payload._id ? { ...c, isApproved: action.payload.isApproved } : c
        );
      });
  },
});

export default adminSlice.reducer;

