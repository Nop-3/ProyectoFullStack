import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { finzService } from '../services/finzService';
import FormularioMovimiento from '../components/FormularioMovimiento';
import ListaMovimientos from '../components/ListaMovimientos'; 
import Deudas from '../components/Deudas';
import Cuentas from '../components/Cuentas';
import Metas from '../components/Metas';

export default function Dashboard() {
    const [movimientos, setMovimientos] = useState([]);
    const [usuario] = useState(() => finzService.obtenerUsuarioLogueado());
    const navigate = useNavigate();

    // Cargar datos desde el service
    const cargarDatos = async () => {
        const datos = await finzService.obtenerTransacciones();
        setMovimientos(datos);
    };

    const eliminarMovimiento = async (id) => {
        const ok = await finzService.eliminarTransaccion(id);
        if (ok) {
            setMovimientos(prev => prev.filter(m => String(m.id) !== String(id)));
        } else {
            // intentar recargar
            await cargarDatos();
        }
    };

    // HU10: Lógica para cerrar sesión
    const manejarLogout = () => {
        finzService.cerrarSesion();
        navigate('/'); // Redirigir al inicio
    };

    // HU07: Protección de ruta y carga inicial
    useEffect(() => {
        if (!usuario) {
            navigate('/'); // Si no hay sesión, rebota al registro
            return;
        }

        const cargar = async () => {
            const datos = await finzService.obtenerTransacciones();
            setMovimientos(datos);
        };

        cargar();
    }, [navigate, usuario]);

    // LÓGICA DE CÁLCULO
 // HU11: Lógica de cálculo detallada
const ingresos = movimientos
    .filter(mov => mov.monto > 0)
    .reduce((acc, mov) => acc + mov.monto, 0);

const gastos = movimientos
    .filter(mov => mov.monto < 0)
    .reduce((acc, mov) => acc + Math.abs(mov.monto), 0);

const saldoTotal = ingresos - gastos;

// Formato de moneda para Medellín/Colombia
const formatoMoneda = (valor) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(valor);
};

    return (
 
        <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
    <div>
        <h1 className="text-primary mb-0">Panel Finz+</h1>
        {/* Aquí usamos el estado 'usuario' que cargamos en el useEffect */}

        <p className="lead">Bienvenido, <strong>{usuario?.nombres || 'Invitado'}</strong></p>
    </div>
    
    <button onClick={manejarLogout} className="btn btn-outline-danger">
        Cerrar Sesión
    </button>
    </div>


            {/* FORMULARIO (HU09) */}
            <FormularioMovimiento alGuardar={cargarDatos} />

           {/* TARJETAS DE RESUMEN (HU11) */}
<div className="row g-3 mb-4">
    {/* Saldo Disponible */}
    <div className="col-md-4">
        <div className={`card text-white shadow ${saldoTotal >= 0 ? 'bg-success' : 'bg-danger'}`}>
            <div className="card-body">
                <h5 className="card-title">Saldo Disponible</h5>
                <h2 className="card-text">{formatoMoneda(saldoTotal)}</h2>
                <small>{saldoTotal < 0 ? '¡Cuidado con los gastos!' : 'Vas por buen camino'}</small>
            </div>
        </div>
    </div>

    {/* Ingresos Totales */}
    <div className="col-md-4">
        <div className="card text-white bg-primary shadow">
            <div className="card-body">
                <h5 className="card-title">Total Ingresos</h5>
                <h2 className="card-text">{formatoMoneda(ingresos)}</h2>
                <small>Dinero que ha entrado</small>
            </div>
        </div>
    </div>

    {/* Gastos Totales */}
    <div className="col-md-4">
        <div className="card text-white bg-warning shadow">
            <div className="card-body">
                <h5 className="card-title">Total Gastos</h5>
                <h2 className="card-text">{formatoMoneda(gastos)}</h2>
                <small>Dinero que ha salido</small>
            </div>
        </div>
    </div>
</div>

            <div className="row g-4 mb-4">
                <div className="col-md-6">
                    <Cuentas />
                </div>
                <div className="col-md-6">
                    <Metas />
                </div>
            </div>

            {/* HISTORIAL DE MOVIMIENTOS (HU08) */}
<div className="card shadow-sm mt-4">
    <div className="card-body">
        <h5 className="card-title mb-4">Historial de Movimientos</h5>
        {/* --- SECCIÓN DE DEUDAS NUEVA --- */}
<Deudas />
        {/* Pasamos el arreglo 'movimientos' por PROPS */}
        <ListaMovimientos movimientos={movimientos} formatoMoneda={formatoMoneda} onEliminar={eliminarMovimiento} />
    </div>
</div>
        </div>
    );
}