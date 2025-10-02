import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for creating a new case
export const createCase = createAsyncThunk(
  'cases/createCase',
  async (caseData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        id: uuidv4(),
        ...caseData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'active',
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for generating case timeline
export const generateCaseTimeline = createAsyncThunk(
  'cases/generateTimeline',
  async (caseId, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const caseItem = state.cases.items.find(c => c.id === caseId);
      
      if (!caseItem) {
        throw new Error('Case not found');
      }
      
      // In a real app, this would analyze evidence and generate a timeline
      // For now, we'll simulate a timeline
      return {
        caseId,
        timeline: [
          {
            id: uuidv4(),
            date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
            title: 'Incident Occurred',
            description: 'The initial incident that led to the case',
            evidenceIds: [],
            type: 'incident'
          },
          {
            id: uuidv4(),
            date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
            title: 'Case Filed',
            description: 'Case was officially filed with the court',
            evidenceIds: [],
            type: 'filing'
          },
          {
            id: uuidv4(),
            date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            title: 'Discovery Phase Began',
            description: 'Started collecting and exchanging evidence',
            evidenceIds: [],
            type: 'process'
          },
          {
            id: uuidv4(),
            date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            title: 'Upcoming Deposition',
            description: 'Scheduled deposition of key witness',
            evidenceIds: [],
            type: 'upcoming'
          },
        ],
        generatedAt: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const casesSlice = createSlice({
  name: 'cases',
  initialState: {
    items: [],
    timelines: {},
    currentCaseId: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentCase: (state, action) => {
      state.currentCaseId = action.payload;
    },
    updateCase: (state, action) => {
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
    deleteCase: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      delete state.timelines[action.payload];
      if (state.currentCaseId === action.payload) {
        state.currentCaseId = null;
      }
    },
    addTimelineEvent: (state, action) => {
      const { caseId, event } = action.payload;
      if (!state.timelines[caseId]) {
        state.timelines[caseId] = { timeline: [] };
      }
      
      state.timelines[caseId].timeline.push({
        ...event,
        id: uuidv4(),
      });
      
      // Sort timeline by date
      state.timelines[caseId].timeline.sort((a, b) => 
        new Date(a.date) - new Date(b.date)
      );
    },
    updateTimelineEvent: (state, action) => {
      const { caseId, eventId, updates } = action.payload;
      if (state.timelines[caseId]) {
        const eventIndex = state.timelines[caseId].timeline.findIndex(
          event => event.id === eventId
        );
        
        if (eventIndex !== -1) {
          state.timelines[caseId].timeline[eventIndex] = {
            ...state.timelines[caseId].timeline[eventIndex],
            ...updates
          };
          
          // Re-sort timeline if date was updated
          if (updates.date) {
            state.timelines[caseId].timeline.sort((a, b) => 
              new Date(a.date) - new Date(b.date)
            );
          }
        }
      }
    },
    deleteTimelineEvent: (state, action) => {
      const { caseId, eventId } = action.payload;
      if (state.timelines[caseId]) {
        state.timelines[caseId].timeline = state.timelines[caseId].timeline.filter(
          event => event.id !== eventId
        );
      }
    },
    addEvidenceToTimelineEvent: (state, action) => {
      const { caseId, eventId, evidenceId } = action.payload;
      if (state.timelines[caseId]) {
        const eventIndex = state.timelines[caseId].timeline.findIndex(
          event => event.id === eventId
        );
        
        if (eventIndex !== -1) {
          const event = state.timelines[caseId].timeline[eventIndex];
          if (!event.evidenceIds.includes(evidenceId)) {
            event.evidenceIds.push(evidenceId);
          }
        }
      }
    },
    removeEvidenceFromTimelineEvent: (state, action) => {
      const { caseId, eventId, evidenceId } = action.payload;
      if (state.timelines[caseId]) {
        const eventIndex = state.timelines[caseId].timeline.findIndex(
          event => event.id === eventId
        );
        
        if (eventIndex !== -1) {
          const event = state.timelines[caseId].timeline[eventIndex];
          event.evidenceIds = event.evidenceIds.filter(id => id !== evidenceId);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createCase.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCase.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        state.currentCaseId = action.payload.id;
      })
      .addCase(createCase.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(generateCaseTimeline.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateCaseTimeline.fulfilled, (state, action) => {
        state.loading = false;
        state.timelines[action.payload.caseId] = {
          timeline: action.payload.timeline,
          generatedAt: action.payload.generatedAt
        };
      })
      .addCase(generateCaseTimeline.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  setCurrentCase, 
  updateCase, 
  deleteCase,
  addTimelineEvent,
  updateTimelineEvent,
  deleteTimelineEvent,
  addEvidenceToTimelineEvent,
  removeEvidenceFromTimelineEvent
} = casesSlice.actions;

// Selectors
export const selectAllCases = (state) => state.cases.items;
export const selectCaseById = (state, caseId) => 
  state.cases.items.find(item => item.id === caseId);
export const selectCurrentCase = (state) => 
  state.cases.items.find(item => item.id === state.cases.currentCaseId);
export const selectCaseTimeline = (state, caseId) => 
  state.cases.timelines[caseId]?.timeline || [];

export default casesSlice.reducer;