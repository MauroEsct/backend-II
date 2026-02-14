import UsersDAO from '../dao/users.dao.js';
import UserRepository from './users.repository.js';
import TicketsDAO from '../dao/tickets.dao.js';
import TicketRepository from './tickets.repository.js'; 

const usersDao = new UsersDAO();
const ticketsDao = new TicketsDAO();

export const userService = new UserRepository(usersDao);
export const ticketService = new TicketRepository(ticketsDao);