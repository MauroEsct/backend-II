import { ticketModel } from '../models/ticket.model.js';

export default class TicketsDAO {
    async create(ticket) {
        return await ticketModel.create(ticket);
    }
}