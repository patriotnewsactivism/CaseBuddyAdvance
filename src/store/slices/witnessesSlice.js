import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for adding a witness
export const addWitness = createAsyncThunk(
  'witnesses/addWitness',
  async (witnessData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        id: uuidv4(),
        ...witnessData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for analyzing witness credibility
export const analyzeWitnessCredibility = createAsyncThunk(
  'witnesses/analyzeCredibility',
  async (witnessId, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const witness = state.witnesses.items.find(w => w.id === witnessId);
      
      if (!witness) {
        throw new Error('Witness not found');
      }
      
      // In a real app, this would call an AI service API
      // For now, we'll simulate an analysis
      return {
        witnessId,
        analysis: {
          credibilityScore: Math.random() * 10, // 0-10 scale
          strengths: [
            'Consistent testimony across multiple statements',
            'Professional background lends authority to testimony',
            'No apparent conflicts of interest'
          ],
          weaknesses: [
            'Potential memory issues regarding specific dates',
            'Limited direct observation of key events',
            'Possible bias due to relationship with defendant'
          ],
          preparationNotes: [
            'Focus on reinforcing timeline consistency',
            'Prepare for cross-examination on observation limitations',
            'Develop questions that establish expertise in relevant area'
          ],
          crossExaminationVulnerabilities: [
            'Prior inconsistent statement from deposition page 45',
            'Gap in timeline knowledge between 2-3pm on incident date',
            'Limited technical expertise in specific area'
          ],
          recommendedApproach: witness.type === 'expert' 
            ? 'Emphasize qualifications and methodology' 
            : 'Focus on personal observations and consistency'
        },
        analyzedAt: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const witnessesSlice = createSlice({
  name: 'witnesses',
  initialState: {
    items: [],
    analyses: {},
    categories: ['fact', 'expert', 'character', 'impeachment', 'rebuttal'],
    loading: false,
    error: null,
  },
  reducers: {
    updateWitness: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.items.findIndex(item => item.id === id);
      if (index !== -1) {
        state.items[index] = { 
          ...state.items[index], 
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
    },
    deleteWitness: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      delete state.analyses[action.payload];
    },
    addCategory: (state, action) => {
      if (!state.categories.includes(action.payload)) {
        state.categories.push(action.payload);
      }
    },
    removeCategory: (state, action) => {
      state.categories = state.categories.filter(category => category !== action.payload);
    },
    addWitnessNote: (state, action) => {
      const { witnessId, note } = action.payload;
      const witness = state.items.find(item => item.id === witnessId);
      if (witness) {
        if (!witness.notes) {
          witness.notes = [];
        }
        witness.notes.push({
          id: uuidv4(),
          content: note,
          createdAt: new Date().toISOString()
        });
      }
    },
    updateWitnessNote: (state, action) => {
      const { witnessId, noteId, content } = action.payload;
      const witness = state.items.find(item => item.id === witnessId);
      if (witness && witness.notes) {
        const noteIndex = witness.notes.findIndex(note => note.id === noteId);
        if (noteIndex !== -1) {
          witness.notes[noteIndex] = {
            ...witness.notes[noteIndex],
            content,
            updatedAt: new Date().toISOString()
          };
        }
      }
    },
    deleteWitnessNote: (state, action) => {
      const { witnessId, noteId } = action.payload;
      const witness = state.items.find(item => item.id === witnessId);
      if (witness && witness.notes) {
        witness.notes = witness.notes.filter(note => note.id !== noteId);
      }
    },
    addWitnessDocument: (state, action) => {
      const { witnessId, document } = action.payload;
      const witness = state.items.find(item => item.id === witnessId);
      if (witness) {
        if (!witness.documents) {
          witness.documents = [];
        }
        witness.documents.push({
          id: uuidv4(),
          ...document,
          addedAt: new Date().toISOString()
        });
      }
    },
    removeWitnessDocument: (state, action) => {
      const { witnessId, documentId } = action.payload;
      const witness = state.items.find(item => item.id === witnessId);
      if (witness && witness.documents) {
        witness.documents = witness.documents.filter(doc => doc.id !== documentId);
      }
    },
    updateWitnessAnalysisNotes: (state, action) => {
      const { witnessId, notes } = action.payload;
      if (state.analyses[witnessId]) {
        state.analyses[witnessId].userNotes = notes;
        state.analyses[witnessId].updatedAt = new Date().toISOString();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addWitness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addWitness.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addWitness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(analyzeWitnessCredibility.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(analyzeWitnessCredibility.fulfilled, (state, action) => {
        state.loading = false;
        state.analyses[action.payload.witnessId] = action.payload.analysis;
      })
      .addCase(analyzeWitnessCredibility.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  updateWitness, 
  deleteWitness,
  addCategory,
  removeCategory,
  addWitnessNote,
  updateWitnessNote,
  deleteWitnessNote,
  addWitnessDocument,
  removeWitnessDocument,
  updateWitnessAnalysisNotes
} = witnessesSlice.actions;

// Selectors
export const selectAllWitnesses = (state) => state.witnesses.items;
export const selectWitnessById = (state, witnessId) => 
  state.witnesses.items.find(item => item.id === witnessId);
export const selectWitnessesByCaseId = (state, caseId) => 
  state.witnesses.items.filter(item => item.caseId === caseId);
export const selectWitnessesByType = (state, type) => 
  state.witnesses.items.filter(item => item.type === type);
export const selectWitnessAnalysis = (state, witnessId) => 
  state.witnesses.analyses[witnessId];
export const selectAllCategories = (state) => state.witnesses.categories;

export default witnessesSlice.reducer;