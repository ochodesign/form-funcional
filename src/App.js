
import './App.css';
import MainPage from './pages/MainPage';
import AdminDashboard from './pages/AdminDashboard';
import LoginAdmin from './pages/LoginAdmin';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';




function App() {
  useEffect(() => {
    if (window.location.pathname === '/') {
      const lastVisit = localStorage.getItem('ultimaVisita');
      const now = Date.now();
      // Solo registrar si pasaron más de 60 segundos desde la última visita
      if (!lastVisit || now - parseInt(lastVisit) > 60000) {
        axios.get('https://darkred-mosquito-698008.hostingersite.com/backend/registrarVisita.php');
        localStorage.setItem('ultimaVisita', now.toString());
      }
    }
  }, []);
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<MainPage />} />
  <Route path="/admin" element={localStorage.getItem('adminAuth') === 'true' ? <AdminDashboard /> : <LoginAdmin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
