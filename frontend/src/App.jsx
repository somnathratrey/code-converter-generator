import { useState, useEffect } from 'react';
import axios from 'axios';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import CodeGenerator from './components/CodeGenerator';
import CodeConverter from './components/CodeConverter';
import CodeDebugger from './components/CodeDebugger';
import HistoryLog from './components/HistoryLog';
import FeedbackForm from './components/FeedbackForm';

// Use relative URLs so requests go through the Vite dev proxy (see vite.config.js).
// Can be overridden with VITE_API_BASE_URL for production deployments.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('generate');
  const [showFeedback, setShowFeedback] = useState(false);
  const [apiStatus, setApiStatus] = useState({ aiProvider: 'mock', databaseFallback: true });
  const [authLoading, setAuthLoading] = useState(true);

  // Validate local storage token and fetch profile
  const fetchUserProfile = async (savedToken) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/auth/profile`, {
        headers: { Authorization: `Bearer ${savedToken}` }
      });
      setUser(response.data);
      
      // Fetch provider status
      const statusResponse = await axios.get(`${API_BASE_URL}/api/code/status`, {
        headers: { Authorization: `Bearer ${savedToken}` }
      });
      setApiStatus(statusResponse.data);
    } catch (err) {
      console.error('Invalid token or server offline:', err);
      // Clear token if invalid
      localStorage.removeItem('token');
      setToken('');
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchUserProfile(token);
    } else {
      setAuthLoading(false);
    }
  }, [token]);

  const handleAuthSuccess = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setActiveTab('generate');
  };

  if (authLoading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        color: 'var(--text-secondary)',
        fontFamily: 'var(--font-sans)',
        fontSize: '1.1rem'
      }}>
        Initializing AI Code Wizard...
      </div>
    );
  }

  // Render Auth screen if not logged in
  if (!token || !user) {
    return <Auth apiBaseUrl={API_BASE_URL} onAuthSuccess={handleAuthSuccess} />;
  }

  // Render dashboard with active panel
  return (
    <Dashboard
      user={user}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={handleLogout}
      status={apiStatus}
      onOpenFeedback={() => setShowFeedback(true)}
    >
      {activeTab === 'generate' && (
        <CodeGenerator apiBaseUrl={API_BASE_URL} authToken={token} />
      )}

      {activeTab === 'convert' && (
        <CodeConverter apiBaseUrl={API_BASE_URL} authToken={token} />
      )}

      {activeTab === 'debug' && (
        <CodeDebugger apiBaseUrl={API_BASE_URL} authToken={token} />
      )}

      {activeTab === 'history' && (
        <HistoryLog apiBaseUrl={API_BASE_URL} authToken={token} />
      )}

      {showFeedback && (
        <FeedbackForm
          apiBaseUrl={API_BASE_URL}
          authToken={token}
          onClose={() => setShowFeedback(false)}
        />
      )}
    </Dashboard>
  );
}
