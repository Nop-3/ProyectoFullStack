import { useEffect, useRef, useState } from 'react';
import { finzService } from '../services/finzService';

export default function FormularioMovimiento({ alGuardar }) {
    // Referencias para capturar datos sin re-renders innecesarios
    const descRef = useRef();
    const montoRef = useRef();
    const catRef = useRef();
    const cuentaRef = useRef();
    const [categorias, setCategorias] = useState(['Alimentación', 'Transporte', 'Hogar', 'Ocio']);
    const [cuentas, setCuentas] = useState([]);
    const [error, setError] = useState(null); // Para manejar el mensaje visualmente

    useEffect(() => {
        const cargarCategorias = async () => {
            const lista = await finzService.obtenerCategorias();
            if (lista.length) setCategorias(lista);
        };
        const cargarCuentas = async () => {
            const lista = await finzService.obtenerCuentas();
            if (lista.length) setCuentas(lista);
        };
        cargarCategorias();
        cargarCuentas();
    }, []);

    const manejarEnvio = async (e) => {
        e.preventDefault();
        
        // 1. Captura de valores
        const descripcion = descRef.current.value.trim();
        const montoRaw = montoRef.current.value;
        const monto = parseFloat(montoRaw);
        const categoriaId = catRef.current.value;
        const cuentaId = cuentaRef.current?.value;

        // 2. Validación Técnica (Estándar 3: No procesar datos vacíos)


        if (!descripcion || !montoRaw || monto === 0 || !cuentaId) {
            setError("Por favor completa todos los campos con valores válidos.");
            return;
        }
        setError(null); // Limpia el error si todo está bien

        // 3. Lógica de Negocio: Definir tipo automáticamente (HU09)
        const nuevaCategoria = categorias.find(c => String(c.id ?? c.nombre ?? c) === String(categoriaId));
        const nuevaCuenta = cuentas.find(c => String(c.id) === String(cuentaId));

        const nuevoMov = {
            descripcion: descripcion,
            monto,
            tipo: monto < 0 ? 'GASTO' : 'INGRESO',
            fecha: new Date().toISOString().slice(0, 19),
            categoria: nuevaCategoria ? { id: nuevaCategoria.id } : null,
            cuenta: nuevaCuenta ? { id: nuevaCuenta.id } : null
        };

        try {
            await finzService.guardarTransaccion(nuevoMov);
            alGuardar();
            descRef.current.value = "";
            montoRef.current.value = "";
            descRef.current.focus(); // Devuelve el foco para el siguiente registro
        } catch (error) {
            console.error('Error guardando transacción:', error);
            setError(`No se pudo guardar la transacción: ${error.message}`);
        }

    };

    return (
        <form onSubmit={manejarEnvio} className="card p-4 mb-4 border-info shadow-sm">
            <h6 className="text-info mb-3 fw-bold">🚀 Registrar Nuevo Movimiento </h6>
            {error && <div className="alert alert-danger py-2 small">{error}</div>}
            <div className="row g-3">
                {/* Descripción */}
                <div className="col-md-5">
                    <label className="form-label small fw-bold">Descripción</label>
                    <input 
                        ref={descRef} 
                        type="text" 
                        className="form-control" 
                        placeholder="¿En qué gastaste?" 
                        required 
                    />
                </div>

                {/* Monto */}
                <div className="col-md-3">
                    <label className="form-label small fw-bold">Monto ($)</label>
                    <input 
                        ref={montoRef} 
                        type="number" 
                        className="form-control" 
                        placeholder="Ej: -5000" 
                        required 
                    />
                    <div className="form-text" style={{fontSize: '0.75rem'}}>Usa "-" para gastos</div>
                </div>

                {/* Categoría */}
                <div className="col-md-2">
                    <label className="form-label small fw-bold">Categoría</label>
                    <select ref={catRef} className="form-select">
                        {categorias.map((categoria) => (
                            <option key={categoria.id ?? categoria.nombre ?? categoria} value={categoria.id ?? categoria.nombre ?? categoria}>
                                {categoria.nombre ?? categoria}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-md-3">
                    <label className="form-label small fw-bold">Cuenta</label>
                    <select ref={cuentaRef} className="form-select">
                        <option value="">Selecciona una cuenta</option>
                        {cuentas.map((cuenta) => (
                            <option key={cuenta.id} value={cuenta.id}>
                                {cuenta.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Botón Acción */}
                <div className="col-md-2 d-flex align-items-end">
                    <button type="submit" className="btn btn-info w-100 text-white fw-bold py-2">
                        Añadir
                    </button>
                </div>
            </div>
        </form>
    );
}
