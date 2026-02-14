import { Router } from 'express';
import passport from 'passport';
import { authorization } from '../middlewares/auth.middleware.js';
import { ticketService } from '../repositories/index.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Lógica de compra
router.post('/:cid/purchase', 
    passport.authenticate('jwt', { session: false }), 
    authorization('user'),
    async (req, res) => {
        try {

            const ticketData = {
                code: uuidv4(),
                amount: 1000,
                purchaser: req.user.email
            };

            const result = await ticketService.createTicket(ticketData);
            res.send({ status: "success", payload: result });
        } catch (error) {
            res.status(500).send({ status: "error", error: error.message });
        }
    }
);

export default router;