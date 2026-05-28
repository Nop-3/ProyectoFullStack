import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { finzService } from '../services/finzService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      // Dispara la petición real a Java que testeamos en Postman
      const usuarioValido = await finzService.loginUsuario(email, password);
      
      if (usuarioValido) {
        alert(`¡Bienvenido de nuevo, ${usuarioValido.nombre}!`);
        navigate('/dashboard'); // Solo si el backend da el 200 OK, pasamos
      }
    } catch (error) {
      const mensaje = error?.message || "Correo o contraseña incorrectos. Inténtalo de nuevo.";
      alert(`❌ ${mensaje}`);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <div className="card shadow-sm p-4">
        <h2 className="text-center mb-4 text-primary font-weight-bold">Iniciar Sesión</h2>
        <form onSubmit={manejarLogin}>
          <div className="form-group mb-3">
            <label className="form-label">Correo Electrónico</label>
            <input 
              type="email" 
              className="form-control" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group mb-4">
            <label className="form-label">Contraseña</label>
            <input 
              type="password" 
              className="form-control" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">Ingresar</button>
        </form>
        <p className="text-center mb-0">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}