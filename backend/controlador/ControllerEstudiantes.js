export const mostrarEstudiantes = async (req, res) => {
    try {
        const respuesta = await fetch(process.env.conexion)
        const data = await respuesta.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'error al obtener el estudiante', error: error.message })
    }
}


export const verEstudiante = async (req, res) => {
    try {
        const id = req.params.id;
        const respuesta = await fetch(`${process.env.conexion}/${id}`)
        const data = await respuesta.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'error al obtener el estudiante', error: error.message })
    }
}


export const agregarEstudiantes = async (req, res) => {
    try {
        const respuesta = await fetch(process.env.conexion, {
            method: "POST",
            headers: {"Content-Type": "application/json",                
            },
            body: JSON.stringify(req.body),
        })
        const data = await respuesta.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({"error al obtener el estudiante": error.message })
    }
}






/*eliminar estudiante*/ 
export const eliminarEstudiantes = async (req, res) => {
    try {
        const { id } = req.params; 

        const respuesta = await fetch(`${process.env.conexion}/${id}`, {
            method: "DELETE",
        });

        if (!respuesta.ok) {
            throw new Error(`Error al eliminar estudiante con id ${id}`);
        }

        const data = await respuesta.json(); 
        res.status(200).json({mensaje: "Estudiante eliminado correctamente",eliminado: data});
    } catch (error) {
          res.status(500).json({ "Error al eliminar el estudiante": error.message });
    }
};
