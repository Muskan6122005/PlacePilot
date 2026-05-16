import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DSA from './pages/DSA';
import PrepHub from './pages/PrepHub';
import Notes from './pages/Notes';
import Resume from './pages/Resume';
import Companies from './pages/Companies';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-dark-900 text-academia-parchment font-sans selection:bg-future-cyan selection:text-dark-900 bg-grid">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Protected Routes wrapped in Layout */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="dsa" element={<DSA />} />
              <Route path="preparation-hub" element={<PrepHub />} />
              <Route path="notes" element={<Notes />} />
              <Route path="resume" element={<Resume />} />
              <Route path="companies" element={<Companies />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
