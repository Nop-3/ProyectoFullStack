import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { finzService } from '../services/finzService';

export default function Deudas() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [listaDeudas, setListaDeudas] = useState([]);
  
  // Recuperamos el usuario activo para asociar la información
  const usuarioActual = JSON.parse(localStorage.getItem('finz_usuario_sesion'));

  // Cargar deudas al montar el componente
  useEffect(() => {
    const cargarDeudas = async () => {
      if (usuarioActual && usuarioActual.email) {
        const deudasGuardadas = await finzService.obtenerDeudas(usuarioActual.email);
        setListaDeudas(deudasGuardadas);
      }
    };

    cargarDeudas();
  }, [usuarioActual]);

  // Procesar registro de nueva deuda
  const onSubmit = async (data) => {
    if (!usuarioActual || !usuarioActual.email) {
      alert("Error: No se identificó un usuario activo.");
      return;
    }

    const nuevaDeuda = {
      acreedor: data.acreedor,
      montoTotal: parseFloat(data.montoTotal),
      cuotasTotales: parseInt(data.cuotasTotales),
      cuotasPagadas: 0,
      usuarioEmail: usuarioActual.email
    };

    try {
      const deudaGuardada = await finzService.guardarDeuda(nuevaDeuda);
      setListaDeudas([...listaDeudas, deudaGuardada]);
      reset();
    } catch (error) {
      console.error('Error guardando deuda:', error);
      alert(`No se pudo guardar la deuda: ${error.message}`);
    }
  };

  // Lógica de Negocio: Pagar una cuota de la deuda seleccionada
  const handlePagarCuota = async (deudaId) => {
    const deudaSeleccionada = listaDeudas.find(deuda => deuda.id === deudaId);
    if (!deudaSeleccionada || deudaSeleccionada.cuotasPagadas >= deudaSeleccionada.cuotasTotales) {
      return;
    }

    const deudaActualizada = {
      ...deudaSeleccionada,
      cuotasPagadas: deudaSeleccionada.cuotasPagadas + 1
    };

    try {
      const deudaGuardada = await finzService.actualizarDeuda(deudaId, { cuotasPagadas: deudaActualizada.cuotasPagadas });
      const deudasActualizadas = listaDeudas.map(deuda => deuda.id === deudaId ? deudaGuardada : deuda);
      setListaDeudas(deudasActualizadas);
    } catch (error) {
      console.error('Error actualizando la deuda:', error);
      alert(`No se pudo actualizar la deuda: ${error.message}`);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row g-4">
        
        {/* FORMULARIO */}
        <div className="col-md-5">
          <div className="card p-4 shadow-sm">
            <h5 className="mb-3 font-weight-bold">Registrar Obligación</h5>
            <form onSubmit={handleSubmit(onSubmit)}>
              
              <div className="mb-3">
                <label className="form-label small">Acreedor</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.acreedor ? 'is-invalid' : ''}`}
                  placeholder="Ej. Banco de Bogotá"
                  {...register("acreedor", { required: "Campo obligatorio" })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small">Monto Total</label>
                <input 
                  type="number" 
                  className={`form-control ${errors.montoTotal ? 'is-invalid' : ''}`}
                  placeholder="0"
                  {...register("montoTotal", { required: "Campo obligatorio", min: 1 })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small">Cuotas Totales</label>
                <input 
                  type="number" 
                  className={`form-control ${errors.cuotasTotales ? 'is-invalid' : ''}`}
                  placeholder="Ej. 12"
                  {...register("cuotasTotales", { required: "Campo obligatorio", min: 1 })}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">Guardar deuda</button>
            </form>
          </div>
        </div>

        {/* TABLA DE CONTROL */}
        <div className="col-md-7">
          <div className="card p-4 shadow-sm">
            <h5 className="mb-4 font-weight-bold">Panel de Control de Pasivos</h5>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr className="small text-muted">
                    <th>ACREEDOR</th>
                    <th>MONTO</th>
                    <th>PROGRESO CUOTAS</th>
                    <th className="text-end">ACCIONES</th>
                  </tr>
                </thead>
                <tbody>
                  {listaDeudas.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-4">No hay deudas registradas.</td>
                    </tr>
                  ) : (
                    listaDeudas.map((deuda) => (
                      <tr key={deuda.id || deuda.acreedor}>
                        <td><strong>{deuda.acreedor}</strong></td>
                        <td>${deuda.montoTotal ? deuda.montoTotal.toLocaleString() : 0}</td>
                        <td>
                          <span className="badge bg-light text-dark border me-2">
                            {deuda.cuotasPagadas} / {deuda.cuotasTotales}
                          </span>
                          {deuda.cuotasPagadas === deuda.cuotasTotales && (
                            <span className="badge bg-success">¡PAGADA!</span>
                          )}
                        </td>
                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-2">
                            <button 
                              className="btn btn-sm btn-outline-success"
                              disabled={deuda.cuotasPagadas === deuda.cuotasTotales}
                              onClick={() => handlePagarCuota(deuda.id)}
                            >
                              Pagar Cuota
                            </button>
                            <button className="btn btn-sm btn-outline-danger" onClick={async () => {
                              if (!window.confirm('¿Eliminar esta deuda?')) return;
                              try {
                                const ok = await finzService.eliminarDeuda(deuda.id);
                                if (ok) setListaDeudas(listaDeudas.filter(d => String(d.id) !== String(deuda.id)));
                              } catch (err) {
                                console.error('Error eliminando deuda:', err);
                                alert('No se pudo eliminar la deuda.');
                              }
                            }}>Eliminar</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}