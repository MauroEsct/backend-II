import { Router } from 'express';
import { createHash, isValidPassword } from '../utils.js';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import UserDTO from '../dto/user.dto.js';
import { userService } from '../repositories/index.js';
import { sendRecoveryMail } from '../services/mailing.service.js';

const router = Router();

// 1. REGISTRO
router.post('/register', async (req, res) => {
    const { first_name, last_name, email, age, password } = req.body;
    try {
        const exists = await userService.getUserByEmail(email);
        if (exists) return res.status(400).send({ status: "error", error: "Usuario ya existe" });

        const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
            role: 'user'
        };

        let result = await userService.createUser(newUser);
        res.send({ status: "success", message: "Usuario registrado" });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

// 2. LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userService.getUserByEmail(email);
        if (!user) return res.status(400).send({ status: "error", error: "Credenciales inválidas" });

        if (!isValidPassword(user, password)) return res.status(403).send({ status: "error", error: "Contraseña incorrecta" });

        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role, first_name: user.first_name }, 
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.send({ status: "success", token });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
    const userDto = new UserDTO(req.user);
    res.send({ status: "success", payload: userDto });
});

router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;
    try {
        const user = await userService.getUserByEmail(email);
        if (!user) return res.status(404).send({ status: "error", error: "Usuario no encontrado" });

        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        const recoveryLink = `http://localhost:8080/api/sessions/reset-password?token=${token}`;

        await sendRecoveryMail(email, recoveryLink);
        res.send({ status: "success", message: "Correo de recuperación enviado" });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

router.post('/reset-password', async (req, res) => {
    const { token, password } = req.body;
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userService.getUserByEmail(decoded.email);

        if (isValidPassword(user, password)) {
            return res.status(400).send({ status: "error", error: "No puedes usar la misma contraseña que ya tenías" });
        }

        // Hashear y actualizar
        user.password = createHash(password);
        await user.save(); 

        res.send({ status: "success", message: "Contraseña actualizada correctamente" });
    } catch (error) {
        res.status(400).send({ status: "error", error: "Enlace inválido o expirado. Solicita uno nuevo." });
    }
});

export default router;