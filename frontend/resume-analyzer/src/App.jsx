import NotFound from './pages/NotFound.pages';
import Interview from './pages/Interview.pages';
import { useState } from 'react';
import mockAnalysis from './data/mockAnalysis';
import Navbar from './components/Navbar.components';
import { Routes, Route } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';

import PublicRoute from './components/PublicRoute';

import { useAuth } from './context/AuthContext';

import Home from './pages/Home.pages';
import Login from './pages/Login.pages';
import Register from './pages/Register.pages';
import Dashboard from './pages/Dashboard.pages';
import Analyze from './pages/Analyze.pages';
import History from './pages/History.pages';

function AppContent() {
  const [analyses, setAnalyses] = useState(mockAnalysis);
  const [latestAnalysis, setLatestAnalysis] = useState(null);

function handleDeleteAnalysis(id) {
  setAnalyses((previous) =>
    previous.filter((analysis) => analysis.id !== id)
  );
}
  return (
    <>
    
      <Navbar />

    <Routes> 
        <Route path="/" element={<Home />} />
      <Route
    path="/login"
    element={
        <PublicRoute>
            <Login />
        </PublicRoute>
    }
/>
      <Route
    path="/register"
    element={
        <PublicRoute>
            <Register />
        </PublicRoute>
    }
/>
     <Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <Dashboard
                latestAnalysis={latestAnalysis}
                analyses={analyses}
            />
        </ProtectedRoute>
    }
/>
       

     <Route
    path="/analyze"
    element={
        <ProtectedRoute>
            <Analyze
                onAnalysisComplete={setLatestAnalysis}
            />
        </ProtectedRoute>
    }
/>
<Route
    path="/history"
    element={
        <ProtectedRoute>
            <History analyses={analyses} />
        </ProtectedRoute>
    }
/>

<Route
  path="/interview"
  element={
    <ProtectedRoute>
      <Interview
        latestAnalysis={latestAnalysis}
      />
    </ProtectedRoute>
  }
/>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}

function App() {

    const { user } = useAuth();

    return (
        <AppContent key={user?.id || 'guest'} />
    );
}
export default App;