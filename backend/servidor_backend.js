import express from 'express';
import dotenv from 'dotenv';
import { mostrarEstudiantes } from './controlador/ControllerEstudiantes.js';
import {verEstudiante} from './controlador/ControllerEstudiantes.js'
import {agregarEstudiantes} from './controlador/ControllerEstudiantes.js';
import { eliminarEstudiantes } from './controlador/ControllerEstudiantes.js';
import cors from 'cors';


dotenv.config()
const PORT = process.env.port;

const app = express();
app.use(cors({origin: 'http://localhost:5173'}))
app.use(express.json());



app.get(`/`,(req,res)=>{
 res.status(200).type('text/plain').send('Hola estamos activos')
})

app.get('/estudiantes', mostrarEstudiantes);
app.get('/estudiantes/:id', verEstudiante);



app.post('/estudiantes', agregarEstudiantes);

app.delete('/estudiantes/:id', eliminarEstudiantes);


app.listen(PORT, ()=>{
    console.log(`servidor en el ${PORT}`);
});
