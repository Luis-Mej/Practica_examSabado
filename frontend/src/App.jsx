import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [estudiante, setEstudiante] = useState(null);

  useEffect(() => {
    fetchEstudiante();
  }, []);

  const fetchEstudiante = async () => {
    try {
      const respuesta = await fetch('http://localhost:8000/estudiantes/1');

      if (!respuesta.ok) {
        throw new Error('Error al obtener datos del estudiante');
      }

      const datos = await respuesta.json();
      setEstudiante(datos);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Estudiantes</h3>

        <div className="input-group w-50">
          <span className="input-group-text">🔍</span>
          <input
            type="text"
            className="form-control"
            placeholder="Buscar estudiante"
          />
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">

          {!estudiante && (
            <div className="alert alert-info text-center mb-0">
              Cargando estudiante...
            </div>
          )}

          {estudiante && estudiante.datos && (
            <div className="table-responsive">
              <table className="table align-middle table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Nombre</th>
                    <th>Estado</th>
                    <th>Correo</th>
                    <th>Teléfono</th>
                    <th>Dirección</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={estudiante.datos.avatar}
                          alt="avatar"
                          width="42"
                          height="42"
                          className="rounded-circle me-3 border"
                        />
                        <div>
                          <div className="fw-semibold">
                            {estudiante.nombre} {estudiante.apellido}
                          </div>
                          <small className="text-muted">
                            ID Estudiante #{estudiante.id}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="badge rounded-pill bg-success">
                        Activo
                      </span>
                    </td>

                    <td>{estudiante.datos.correo}</td>
                    <td>{estudiante.datos.telefono}</td>
                    <td>{estudiante.datos.direccion}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>

      <div className="text-muted text-center mt-3">
        Mostrando información de un estudiante
      </div>

    </div>
  );
}

export default App;
