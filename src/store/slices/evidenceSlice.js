import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for uploading evidence
export const uploadEvidence = createAsyncThunk(
  'evidence/uploadEvidence',
  async (evidenceData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call to upload the file
      // For now, we'll simulate a successful upload
      return {
        id: uuidv4(),
        ...evidenceData,
        uploadedAt: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for analyzing evidence with AI
export const analyzeEvidence = createAsyncThunk(
  'evidence/analyzeEvidence',
  async (evidenceId, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const evidence = state.evidence.items.find(item => item.id === evidenceId);
      
      if (!evidence) {
        throw new Error('Evidence not found');
      }
      
      // In a real app, this would be an API call to an AI service
      // For now, we'll simulate an analysis result
      return {
        evidenceId,
        analysis: {
          summary: `AI-generated summary of ${evidence.name}`,
          keyPoints: [
            'Key point 1 extracted from the evidence',
            'Key point 2 extracted from the evidence',
            'Key point 3 extracted from the evidence',
          ],
          relevance: 'High',
          suggestedTags: ['important', 'document', 'testimony'],
        },
        analyzedAt: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const evidenceSlice = createSlice({
  name: 'evidence',
  initialState: {
    items: [],
    analyses: {},
    tags: ['document', 'photo', 'video', 'audio', 'testimony', 'expert', 'physical', 'digital', 'important', 'questionable'],
    loading: false,
    error: null,
    currentFilter: null,
    searchTerm: '',
  },
  reducers: {
    addTag: (state, action) => {
      if (!state.tags.includes(action.payload)) {
        state.tags.push(action.payload);
      }
    },
    removeTag: (state, action) => {
      state.tags = state.tags.filter(tag => tag !== action.payload);
    },
    addTagToEvidence: (state, action) => {
      const { evidenceId, tag } = action.payload;
      const evidence = state.items.find(item => item.id === evidenceId);
      if (evidence && !evidence.tags.includes(tag)) {
        evidence.tags.push(tag);
      }
    },
    removeTagFromEvidence: (state, action) => {
      const { evidenceId, tag } = action.payload;
      const evidence = state.items.find(item => item.id === evidenceId);
      if (evidence) {
        evidence.tags = evidence.tags.filter(t => t !== tag);
      }
    },
    setFilter: (state, action) => {
      state.currentFilter = action.payload;
    },
    clearFilter: (state) => {
      state.currentFilter = null;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    deleteEvidence: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      delete state.analyses[action.payload];
    },
    updateEvidence: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.items.findIndex(item => item.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadEvidence.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadEvidence.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push({
          ...action.payload,
          tags: action.payload.tags || [],
        });
      })
      .addCase(uploadEvidence.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(analyzeEvidence.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(analyzeEvidence.fulfilled, (state, action) => {
        state.loading = false;
        state.analyses[action.payload.evidenceId] = action.payload.analysis;
      })
      .addCase(analyzeEvidence.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  addTag, 
  removeTag, 
  addTagToEvidence, 
  removeTagFromEvidence, 
  setFilter, 
  clearFilter, 
  setSearchTerm,
  deleteEvidence,
  updateEvidence
} = evidenceSlice.actions;

// Selectors
export const selectAllEvidence = (state) => state.evidence.items;
export const selectEvidenceById = (state, evidenceId) => 
  state.evidence.items.find(item => item.id === evidenceId);
export const selectFilteredEvidence = (state) => {
  const { items, currentFilter, searchTerm } = state.evidence;
  
  return items.filter(item => {
    // Filter by tag if a filter is set
    const matchesFilter = !currentFilter || item.tags.includes(currentFilter);
    
    // Filter by search term if one is provided
    const matchesSearch = !searchTerm || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesFilter && matchesSearch;
  });
};
export const selectEvidenceAnalysis = (state, evidenceId) => 
  state.evidence.analyses[evidenceId];
export const selectAllTags = (state) => state.evidence.tags;

export default evidenceSlice.reducer;