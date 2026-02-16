import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchIssues = createAsyncThunk("issues/fetch", async (projectId) => {
  const { data } = await api.get("/issues", { params: { projectId } });
  return data;
});

export const updateIssue = createAsyncThunk("issues/update", async ({ id, patch }) => {
  const { data } = await api.put(`/issues/${id}`, patch);
  return data;
});

const slice = createSlice({
  name: "issues",
  initialState: { items: [], loading: false },
  reducers: {
    optimisticMove(state, action) {
      const { issueId, status } = action.payload;
      const issue = state.items.find((i) => i.id === issueId);
      if (issue) issue.status = status;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIssues.pending, (state) => { state.loading = true; })
      .addCase(fetchIssues.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(updateIssue.fulfilled, (state, action) => {
        state.items = state.items.map((i) => (i.id === action.payload.id ? action.payload : i));
      });
  }
});

export const { optimisticMove } = slice.actions;
export default slice.reducer;
