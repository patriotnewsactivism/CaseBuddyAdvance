import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for user login
export const loginUser = createAsyncThunk(
  'user/login',
  async (credentials, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call to authenticate
      // For now, we'll simulate a successful login with mock data
      if (credentials.email && credentials.password) {
        return {
          id: '1',
          email: credentials.email,
          name: 'Demo User',
          role: 'attorney',
          token: 'mock-jwt-token',
          settings: {
            theme: 'light',
            notifications: true,
            defaultView: 'dashboard'
          }
        };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for user registration
export const registerUser = createAsyncThunk(
  'user/register',
  async (userData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call to register
      // For now, we'll simulate a successful registration
      if (userData.email && userData.password && userData.name) {
        return {
          id: '1',
          email: userData.email,
          name: userData.name,
          role: userData.role || 'attorney',
          token: 'mock-jwt-token',
          settings: {
            theme: 'light',
            notifications: true,
            defaultView: 'dashboard'
          }
        };
      } else {
        throw new Error('Invalid user data');
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for loading user profile
export const loadUserProfile = createAsyncThunk(
  'user/loadProfile',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { token } = getState().user;
      
      if (!token) {
        throw new Error('No authentication token');
      }
      
      // In a real app, this would be an API call to get user profile
      // For now, we'll simulate a successful profile load
      return {
        id: '1',
        email: 'demo@example.com',
        name: 'Demo User',
        role: 'attorney',
        settings: {
          theme: 'light',
          notifications: true,
          defaultView: 'dashboard'
        }
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    id: null,
    email: null,
    name: null,
    role: null,
    token: localStorage.getItem('token'),
    settings: {
      theme: 'light',
      notifications: true,
      defaultView: 'dashboard'
    },
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      localStorage.removeItem('token');
      state.id = null;
      state.email = null;
      state.name = null;
      state.role = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    updateUserSettings: (state, action) => {
      state.settings = {
        ...state.settings,
        ...action.payload
      };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.id = action.payload.id;
        state.email = action.payload.email;
        state.name = action.payload.name;
        state.role = action.payload.role;
        state.token = action.payload.token;
        state.settings = action.payload.settings;
        state.isAuthenticated = true;
        localStorage.setItem('token', action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.id = action.payload.id;
        state.email = action.payload.email;
        state.name = action.payload.name;
        state.role = action.payload.role;
        state.token = action.payload.token;
        state.settings = action.payload.settings;
        state.isAuthenticated = true;
        localStorage.setItem('token', action.payload.token);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(loadUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.id = action.payload.id;
        state.email = action.payload.email;
        state.name = action.payload.name;
        state.role = action.payload.role;
        state.settings = action.payload.settings;
      })
      .addCase(loadUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // If token is invalid, logout
        if (action.payload === 'Invalid token') {
          state.isAuthenticated = false;
          state.token = null;
          localStorage.removeItem('token');
        }
      });
  },
});

export const { logout, updateUserSettings, clearError } = userSlice.actions;

// Selectors
export const selectUser = (state) => ({
  id: state.user.id,
  email: state.user.email,
  name: state.user.name,
  role: state.user.role,
});
export const selectIsAuthenticated = (state) => state.user.isAuthenticated;
export const selectUserSettings = (state) => state.user.settings;
export const selectUserLoading = (state) => state.user.loading;
export const selectUserError = (state) => state.user.error;

export default userSlice.reducer;