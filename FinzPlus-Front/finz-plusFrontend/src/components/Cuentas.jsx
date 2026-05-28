import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { finzService } from '../services/finzService';

export default function Cuentas() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [cuentas, setCuentas] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarCuentas = async () => {
      try {
        const lista = await finzService.obtenerCuentas();
        setCuentas(lista);
      } catch (err) {
        console.error('Error cargando cuentas:', err);
        setError('No se pudieron cargar las cuentas.');
      }
    };

    cargarCuentas();
  }, []);

  const onSubmit = async (data) => {
    const nuevaCuenta = {
      nombre: data.nombre,
      saldo: parseFloat(data.saldo)
    };

    try {
      const cuentaGuardada = await finzService.guardarCuenta(nuevaCuenta);
      setCuentas([...cuentas, cuentaGuardada]);
      reset();
      setError(null);
    } catch (err) {
      console.error('Error guardando cuenta:', err);
      setError(`No se pudo guardar la cuenta: ${err.message}`);
    }
  };

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="card-title mb-3">Cuentas</h5>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label small">Nombre de la cuenta</label>
            <input
              type="text"
              className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
              {...register('nombre', { required: 'El nombre es obligatorio' })}
            />
            {errors.nombre && <div className="invalid-feedback">{errors.nombre.message}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label small">Saldo inicial</label>
            <input
              type="number"
              className={`form-control ${errors.saldo ? 'is-invalid' : ''}`}
              {...register('saldo', { required: 'El saldo es obligatorio', valueAsNumber: true, min: { value: 0, message: 'El saldo no puede ser negativo' } })}
            />
            {errors.saldo && <div className="invalid-feedback">{errors.saldo.message}</div>}
          </div>

          <button type="submit" className="btn btn-primary w-100">Agregar cuenta</button>
        </form>

        {error && <div className="alert alert-danger mt-3 py-2">{error}</div>}

        <div className="table-responsive mt-4">
          <table className="table table-sm table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Cuenta</th>
                <th className="text-end">Saldo</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cuentas.length === 0 ? (
                <tr>
                  <td colSpan="2" className="text-center text-muted py-4">No hay cuentas registradas.</td>
                </tr>
              ) : (
                cuentas.map((cuenta, index) => (
                  <tr key={cuenta.id ?? index}>
                    <td>{cuenta.nombre || cuenta.name || 'Cuenta'}</td>
                    <td className="text-end">${(cuenta.saldo ?? 0).toLocaleString()}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={async () => {
                          if (!window.confirm('¿Eliminar esta cuenta?')) return;
                          try {
                            const ok = await finzService.eliminarCuenta(cuenta.id ?? cuenta);
                            if (ok) setCuentas(cuentas.filter(c => String(c.id) !== String(cuenta.id ?? cuenta)));
                          } catch (err) {
                            console.error('Error eliminando cuenta:', err);
                            setError('No se pudo eliminar la cuenta.');
                          }
                        }}
                      >Eliminar</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
