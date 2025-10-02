import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for creating a task
export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        id: uuidv4(),
        ...taskData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: taskData.status || 'pending',
        priority: taskData.priority || 'medium',
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for generating recommended tasks
export const generateRecommendedTasks = createAsyncThunk(
  'tasks/generateRecommended',
  async (caseId, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const caseItem = state.cases.items.find(c => c.id === caseId);
      
      if (!caseItem) {
        throw new Error('Case not found');
      }
      
      // In a real app, this would call an AI service API
      // For now, we'll simulate recommended tasks
      return {
        caseId,
        tasks: [
          {
            id: uuidv4(),
            caseId,
            title: 'Review and organize initial evidence',
            description: 'Sort through all collected evidence and organize by type and relevance',
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            assignedTo: null,
            status: 'pending',
            priority: 'high',
            category: 'evidence',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: uuidv4(),
            caseId,
            title: 'Prepare initial witness list',
            description: 'Identify all potential witnesses and create preliminary witness list',
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            assignedTo: null,
            status: 'pending',
            priority: 'high',
            category: 'witnesses',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: uuidv4(),
            caseId,
            title: 'Draft initial discovery requests',
            description: 'Prepare document requests, interrogatories, and requests for admission',
            dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
            assignedTo: null,
            status: 'pending',
            priority: 'medium',
            category: 'discovery',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: uuidv4(),
            caseId,
            title: 'Research legal precedents',
            description: 'Research case law related to key legal issues in the case',
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            assignedTo: null,
            status: 'pending',
            priority: 'medium',
            category: 'legal',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: uuidv4(),
            caseId,
            title: 'Identify potential expert witnesses',
            description: 'Research and identify experts who could provide testimony',
            dueDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
            assignedTo: null,
            status: 'pending',
            priority: 'medium',
            category: 'witnesses',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ],
        generatedAt: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    categories: ['evidence', 'witnesses', 'discovery', 'legal', 'filing', 'client', 'administrative'],
    priorities: ['low', 'medium', 'high', 'urgent'],
    statuses: ['pending', 'in_progress', 'completed', 'deferred', 'cancelled'],
    loading: false,
    error: null,
  },
  reducers: {
    updateTask: (state, action) => {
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
    deleteTask: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    completeTask: (state, action) => {
      const task = state.items.find(item => item.id === action.payload);
      if (task) {
        task.status = 'completed';
        task.completedAt = new Date().toISOString();
        task.updatedAt = new Date().toISOString();
      }
    },
    addCategory: (state, action) => {
      if (!state.categories.includes(action.payload)) {
        state.categories.push(action.payload);
      }
    },
    removeCategory: (state, action) => {
      state.categories = state.categories.filter(category => category !== action.payload);
    },
    addTaskComment: (state, action) => {
      const { taskId, comment } = action.payload;
      const task = state.items.find(item => item.id === taskId);
      if (task) {
        if (!task.comments) {
          task.comments = [];
        }
        task.comments.push({
          id: uuidv4(),
          content: comment,
          createdAt: new Date().toISOString()
        });
      }
    },
    updateTaskComment: (state, action) => {
      const { taskId, commentId, content } = action.payload;
      const task = state.items.find(item => item.id === taskId);
      if (task && task.comments) {
        const commentIndex = task.comments.findIndex(comment => comment.id === commentId);
        if (commentIndex !== -1) {
          task.comments[commentIndex] = {
            ...task.comments[commentIndex],
            content,
            updatedAt: new Date().toISOString()
          };
        }
      }
    },
    deleteTaskComment: (state, action) => {
      const { taskId, commentId } = action.payload;
      const task = state.items.find(item => item.id === taskId);
      if (task && task.comments) {
        task.comments = task.comments.filter(comment => comment.id !== commentId);
      }
    },
    addTaskAttachment: (state, action) => {
      const { taskId, attachment } = action.payload;
      const task = state.items.find(item => item.id === taskId);
      if (task) {
        if (!task.attachments) {
          task.attachments = [];
        }
        task.attachments.push({
          id: uuidv4(),
          ...attachment,
          addedAt: new Date().toISOString()
        });
      }
    },
    removeTaskAttachment: (state, action) => {
      const { taskId, attachmentId } = action.payload;
      const task = state.items.find(item => item.id === taskId);
      if (task && task.attachments) {
        task.attachments = task.attachments.filter(attachment => attachment.id !== attachmentId);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(generateRecommendedTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateRecommendedTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = [...state.items, ...action.payload.tasks];
      })
      .addCase(generateRecommendedTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  updateTask, 
  deleteTask,
  completeTask,
  addCategory,
  removeCategory,
  addTaskComment,
  updateTaskComment,
  deleteTaskComment,
  addTaskAttachment,
  removeTaskAttachment
} = tasksSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.items;
export const selectTaskById = (state, taskId) => 
  state.tasks.items.find(item => item.id === taskId);
export const selectTasksByCaseId = (state, caseId) => 
  state.tasks.items.filter(item => item.caseId === caseId);
export const selectTasksByStatus = (state, status) => 
  state.tasks.items.filter(item => item.status === status);
export const selectTasksByPriority = (state, priority) => 
  state.tasks.items.filter(item => item.priority === priority);
export const selectTasksByCategory = (state, category) => 
  state.tasks.items.filter(item => item.category === category);
export const selectUpcomingTasks = (state) => 
  state.tasks.items
    .filter(item => item.status !== 'completed' && item.status !== 'cancelled')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
export const selectAllCategories = (state) => state.tasks.categories;
export const selectAllPriorities = (state) => state.tasks.priorities;
export const selectAllStatuses = (state) => state.tasks.statuses;

export default tasksSlice.reducer;