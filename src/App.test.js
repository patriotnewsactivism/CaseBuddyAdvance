import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import App from './App';
import { store } from './store';
import theme from './assets/styles/theme';

// Mock components to avoid actual API calls and complex rendering
jest.mock('./pages/Dashboard', () => () => <div data-testid="dashboard">Dashboard</div>);
jest.mock('./pages/auth/Login', () => () => <div data-testid="login">Login</div>);
jest.mock('./components/layout/Layout', () => ({ children }) => <div data-testid="layout">{children}</div>);

test('renders login page when not authenticated', () => {
  // Mock the Redux state to simulate not being authenticated
  const mockStore = {
    ...store,
    getState: () => ({
      user: {
        isAuthenticated: false,
      },
    }),
    subscribe: jest.fn(),
    dispatch: jest.fn(),
  };

  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  );
  
  expect(screen.getByTestId('login')).toBeInTheDocument();
});

test('renders dashboard when authenticated', () => {
  // Mock the Redux state to simulate being authenticated
  const mockStore = {
    ...store,
    getState: () => ({
      user: {
        isAuthenticated: true,
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        role: 'attorney',
      },
    }),
    subscribe: jest.fn(),
    dispatch: jest.fn(),
  };

  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  );
  
  expect(screen.getByTestId('layout')).toBeInTheDocument();
});