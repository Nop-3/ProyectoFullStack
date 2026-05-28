/* 📂 ARCHIVO: src/App.jsx */
// React import no necesario con el nuevo JSX transform
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login'; // <-- Importamos el nuevo Login
import Registro from './pages/Registro';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Barra de Navegación Simple con Bootstrap */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow-sm">
          <div className="container">
            <Link className="navbar-brand font-weight-bold" to="/">Finz+</Link>
            <div className="navbar-nav">
              <Link className="nav-link" to="/">Login</Link>
              <Link className="nav-link" to="/registro">Registrarse</Link>
            </div>
          </div>
        </nav>

        {/* Definición de Rutas */}
        <div className="container">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;