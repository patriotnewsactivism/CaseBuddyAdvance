import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store } from './store';
import theme from './assets/styles/theme';
import Layout from './components/layout/Layout';
import { selectIsAuthenticated, loadUserProfile } from './store/slices/userSlice';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Main Pages
import Dashboard from './pages/Dashboard';
import CasesList from './pages/cases/CasesList';
import CaseDetails from './pages/cases/CaseDetails';
import CaseTimeline from './pages/cases/CaseTimeline';
import EvidenceLibrary from './pages/evidence/EvidenceLibrary';
import EvidenceUpload from './pages/evidence/EvidenceUpload';
import EvidenceAnalysis from './pages/evidence/EvidenceAnalysis';
import DocumentAnalysis from './pages/ai-tools/DocumentAnalysis';
import StrategySimulator from './pages/ai-tools/StrategySimulator';
import TrialSimulator from './pages/ai-tools/TrialSimulator';
import FilingsList from './pages/filings/FilingsList';
import FilingTemplates from './pages/filings/FilingTemplates';
import FilingDeadlines from './pages/filings/FilingDeadlines';
import WitnessesList from './pages/witnesses/WitnessesList';
import TasksList from './pages/tasks/TasksList';
import Calendar from './pages/Calendar';
import DepositionGuide from './pages/guides/DepositionGuide';
import CourtroomEtiquette from './pages/guides/CourtroomEtiquette';
import EvidenceRules from './pages/guides/EvidenceRules';
import CrossExamination from './pages/guides/CrossExamination';
import Settings from './pages/Settings';
import Help from './pages/Help';
import NotFound from './pages/NotFound';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const dispatch = useDispatch();
  
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(loadUserProfile());
    }
  }, [dispatch, isAuthenticated]);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// App Component
const AppContent = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />
        <Route path="/forgot-password" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <ForgotPassword />} />
        
        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
        
        {/* Cases Routes */}
        <Route path="/cases" element={<ProtectedRoute><Layout><CasesList /></Layout></ProtectedRoute>} />
        <Route path="/cases/:id" element={<ProtectedRoute><Layout><CaseDetails /></Layout></ProtectedRoute>} />
        <Route path="/cases/timeline" element={<ProtectedRoute><Layout><CaseTimeline /></Layout></ProtectedRoute>} />
        <Route path="/cases/details" element={<ProtectedRoute><Layout><CaseDetails /></Layout></ProtectedRoute>} />
        
        {/* Evidence Routes */}
        <Route path="/evidence" element={<ProtectedRoute><Layout><EvidenceLibrary /></Layout></ProtectedRoute>} />
        <Route path="/evidence/upload" element={<ProtectedRoute><Layout><EvidenceUpload /></Layout></ProtectedRoute>} />
        <Route path="/evidence/analysis" element={<ProtectedRoute><Layout><EvidenceAnalysis /></Layout></ProtectedRoute>} />
        
        {/* AI Tools Routes */}
        <Route path="/ai/document-analysis" element={<ProtectedRoute><Layout><DocumentAnalysis /></Layout></ProtectedRoute>} />
        <Route path="/ai/strategy" element={<ProtectedRoute><Layout><StrategySimulator /></Layout></ProtectedRoute>} />
        <Route path="/ai/trial-simulator" element={<ProtectedRoute><Layout><TrialSimulator /></Layout></ProtectedRoute>} />
        
        {/* Filings Routes */}
        <Route path="/filings" element={<ProtectedRoute><Layout><FilingsList /></Layout></ProtectedRoute>} />
        <Route path="/filings/templates" element={<ProtectedRoute><Layout><FilingTemplates /></Layout></ProtectedRoute>} />
        <Route path="/filings/deadlines" element={<ProtectedRoute><Layout><FilingDeadlines /></Layout></ProtectedRoute>} />
        
        {/* Witnesses Route */}
        <Route path="/witnesses" element={<ProtectedRoute><Layout><WitnessesList /></Layout></ProtectedRoute>} />
        
        {/* Tasks Route */}
        <Route path="/tasks" element={<ProtectedRoute><Layout><TasksList /></Layout></ProtectedRoute>} />
        
        {/* Calendar Route */}
        <Route path="/calendar" element={<ProtectedRoute><Layout><Calendar /></Layout></ProtectedRoute>} />
        
        {/* Legal Guides Routes */}
        <Route path="/guides/depositions" element={<ProtectedRoute><Layout><DepositionGuide /></Layout></ProtectedRoute>} />
        <Route path="/guides/courtroom" element={<ProtectedRoute><Layout><CourtroomEtiquette /></Layout></ProtectedRoute>} />
        <Route path="/guides/evidence-rules" element={<ProtectedRoute><Layout><EvidenceRules /></Layout></ProtectedRoute>} />
        <Route path="/guides/cross-examination" element={<ProtectedRoute><Layout><CrossExamination /></Layout></ProtectedRoute>} />
        
        {/* Settings Route */}
        <Route path="/settings" element={<ProtectedRoute><Layout><Settings /></Layout></ProtectedRoute>} />
        
        {/* Help Route */}
        <Route path="/help" element={<ProtectedRoute><Layout><Help /></Layout></ProtectedRoute>} />
        
        {/* Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

// Root App Component with Providers
const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
};

export default App;