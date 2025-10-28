import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import { db } from './config/db.js';

import servicesRoutes from './routes/servicesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import appointmentsRoutes from './routes/appointmentsRoutes.js';

import cors from 'cors';

//variables de entorno

dotenv.config();

//Config la app

const app = express();

//Leer datos via Body
app.use(express.json());

app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);

//Conectar a la BD
db();
//Definir ruta

app.use('/api/services', servicesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentsRoutes);

//Definir puerto
const PORT = process.env.PORT || 4000;

//Arrancar la app
app.listen(PORT, () => {
  console.log(
    colors.blue.bgMagenta(
      'El servidor se esta ajecutando en el puerto: ',
      colors.bold(PORT),
    ),
  );
});
