import { configureStore } from '@reduxjs/toolkit';
import evidenceReducer from './slices/evidenceSlice';
import casesReducer from './slices/casesSlice';
import aiToolsReducer from './slices/aiToolsSlice';
import filingsReducer from './slices/filingsSlice';
import witnessesReducer from './slices/witnessesSlice';
import tasksReducer from './slices/tasksSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    evidence: evidenceReducer,
    cases: casesReducer,
    aiTools: aiToolsReducer,
    filings: filingsReducer,
    witnesses: witnessesReducer,
    tasks: tasksReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['evidence/uploadEvidence/fulfilled'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['meta.arg', 'payload.timestamp'],
        // Ignore these paths in the state
        ignoredPaths: ['evidence.files'],
      },
    }),
});

export default store;