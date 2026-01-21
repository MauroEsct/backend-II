import { Router } from 'express';
import { userModel } from '../models/user.model.js';
import { createHash, isValidPassword } from '../utils.js';
import passport from 'passport';
import jwt from 'jsonwebtoken';

const router = Router();


router.post('/register', async (req, res) => {
    const { first_name, last_name, email, age, password } = req.body;
    try {
        const exists = await userModel.findOne({ email });
        if (exists) return res.status(400).send({ status: "error", error: "Usuario ya existe" });

        const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
            role: 'user'
        };

        let result = await userModel.create(newUser);
        res.send({ status: "success", message: "Usuario registrado" });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

//LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (!user) return res.status(400).send({ status: "error", error: "Credenciales inválidas" });

        // V password
        if (!isValidPassword(user, password)) return res.status(403).send({ status: "error", error: "Contraseña incorrecta" });

        //Token JWT
        const token = jwt.sign({ email: user.email, role: user.role, first_name: user.first_name }, 'coderSecret', { expiresIn: '24h' });

        res.send({ status: "success", token });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

// 3. CURRENT
router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
    res.send({ status: "success", payload: req.user });
});

export default router;