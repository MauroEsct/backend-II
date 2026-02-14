import express from 'express';
import mongoose from 'mongoose';
import passport from 'passport';
import dotenv from 'dotenv';
import initializePassport from './config/passport.config.js';
import sessionsRouter from './routes/sessions.router.js';
import cartsRouter from './routes/carts.router.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Conectado a la Base de Datos"))
    .catch(error => console.error("Error al conectar a BD:", error));

initializePassport();
app.use(passport.initialize());

app.use('/api/sessions', sessionsRouter);

app.use('/api/carts', cartsRouter);

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));