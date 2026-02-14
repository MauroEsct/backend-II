import mongoose from 'mongoose';

const ticketCollection = 'tickets';

const ticketSchema = new mongoose.Schema({
    code: { type: String, unique: true, required: true }, // Código único de la compra
    purchase_datetime: { type: Date, default: Date.now }, // Fecha y hora
    amount: { type: Number, required: true }, // Total de la compra
    purchaser: { type: String, required: true } // Email del usuario que compra
});

export const ticketModel = mongoose.model(ticketCollection, ticketSchema);