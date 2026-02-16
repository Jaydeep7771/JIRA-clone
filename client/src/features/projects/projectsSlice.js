import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchProjects = createAsyncThunk("projects/fetch", async () => {
  const { data } = await api.get("/projects");
  return data;
});

const slice = createSlice({
  name: "projects",
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => { state.loading = true; })
      .addCase(fetchProjects.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; });
  }
});

export default slice.reducer;
