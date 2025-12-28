import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './pages/login';
import { GlobalContext } from './context/AuthContext';
import ProtectedRoute from './guards/ProtectedRoute';
import Dashboard from './pages/dashboard';
import MyNavigate from './components/navigate';
import Registration from './pages/registration';
import NotFoundPage from './pages/notFound';
import { useContext, useEffect } from 'react';
import TicketDetails from './pages/ticket';
import HomePage from './pages/home';
import NewTicket from './pages/new-ticket';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { isTokenExpired, getTokenFromStorage } from './utils/tokenUtils';

const queryClient = new QueryClient();

const AppContent = () => {
  const context = useContext(GlobalContext);
  const isConnected = context?.state?.token != null;

  useEffect(() => {
    const token = getTokenFromStorage();
    
    if (token && isTokenExpired(token)) {
      localStorage.removeItem('token');
      context?.dispatch({ type: 'LOGOUT' });
    }
  }, []);

  return (
    <>
      <MyNavigate />
        <Routes>
          <Route path="/ticket/:ticketId" element={<TicketDetails />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<ProtectedRoute isOk={!isConnected}><Registration /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute isOk={isConnected}><Dashboard /></ProtectedRoute>} />
          <Route path="/new-ticket" element={<ProtectedRoute isOk={isConnected&&context?.state?.user?.role==='customer'}><NewTicket /></ProtectedRoute>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;