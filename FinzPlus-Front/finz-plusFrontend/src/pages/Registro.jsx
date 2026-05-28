/* 📂 ARCHIVO: src/pages/Registro.jsx */
// React default import not required with new JSX transform
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom'; 
import  finzService  from '../services/finzService';

export default function Registro() {
    // formState: { errors } captura las validaciones en tiempo real
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate(); 

    const alEnviar = async (datos) => {
        console.log("Datos capturados para enviar a Java:", datos);
        
        try {
            // Mandamos los datos reales al método registrar de tu servicio
            const respuesta = await finzService.registrarUsuario(datos);
            
            if (respuesta) {
                alert("¡Cuenta creada exitosamente en MySQL!");
                navigate('/'); // Lo mandamos al Login para que estrene sus credenciales
            }
        } catch (error) {
            console.error("Error al registrar:", error);
            const mensaje = error?.message || "No se pudo crear la cuenta. Verifica que el correo no esté registrado.";
            alert(`❌ ${mensaje}`);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <form onSubmit={handleSubmit(alEnviar)} className="card p-4 shadow border-primary">
                        <h2 className="text-center text-primary mb-4">Registro Finz+</h2>
                        
                        {/* CAMPO 1: NOMBRE COMPLETOS */}
                        <div className="mb-3">
                            <label className="form-label">Nombres Completos</label>
                            <input 
                                type="text"
                                {...register("nombre", { required: "El nombre es obligatorio" })} 
                                className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                            />
                            {errors.nombre && <div className="invalid-feedback">{errors.nombre.message}</div>}
                        </div>

                        {/* CAMPO 2: CORREO ELECTRÓNICO */}
                        <div className="mb-3">
                            <label className="form-label">Correo Electrónico</label>
                            <input 
                                type="email"
                                {...register("email", { 
                                    required: "El correo es obligatorio",
                                    pattern: { value: /^\S+@\S+$/i, message: "El formato de correo no es válido" }
                                })} 
                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                placeholder="ejemplo@correo.com"
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                        </div>

                        {/* CAMPO 3: CONTRASEÑA */}
                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input 
                                type="password"
                                autoComplete="new-password"
                                {...register("password", { 
                                    required: "La contraseña es obligatoria",
                                    minLength: { value: 4, message: "Mínimo 4 caracteres" }
                                })} 
                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            />
                            {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
                        </div>

                        {/* 📱 CAMPO 4: TELÉFONO / CELULAR */}
                        <div className="mb-3">
                            <label className="form-label">Teléfono / Celular</label>
                            <input 
                                type="tel"
                                {...register("telefono", { 
                                    required: "El teléfono es obligatorio",
                                    pattern: { value: /^[0-9]+$/i, message: "El teléfono solo debe contener números" }
                                })} 
                                className={`form-control ${errors.telefono ? 'is-invalid' : ''}`}
                                placeholder="3001234567"
                            />
                            {errors.telefono && <div className="invalid-feedback">{errors.telefono.message}</div>}
                        </div>

                        {/* CAMPO 5: DIRECCIÓN */}
                        <div className="mb-3">
                            <label className="form-label">Dirección / Ciudad</label>
                            <input 
                                type="text"
                                {...register("direccion", { required: "La dirección es obligatoria" })} 
                                className={`form-control ${errors.direccion ? 'is-invalid' : ''}`}
                                placeholder="Medellín, Colombia"
                            />
                            {errors.direccion && <div className="invalid-feedback">{errors.direccion.message}</div>}
                        </div>

                        <button type="submit" className="btn btn-primary w-100 mt-3">
                            Crear mi cuenta y registrarme
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}