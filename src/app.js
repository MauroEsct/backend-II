import express from 'express';
import mongoose from 'mongoose';
import passport from 'passport';
import initializePassport from './config/passport.config.js';
import sessionsRouter from './routes/sessions.router.js';

const app = express();
const PORT = 8080;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
    .then(() => console.log("Conectado a la Base de Datos"))
    .catch(error => console.error("Error al conectar a BD:", error));

//Passport
initializePassport();
app.use(passport.initialize());

// Rutas
app.use('/api/sessions', sessionsRouter);

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));