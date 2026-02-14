import UsersDAO from '../dao/users.dao.js';
import UserRepository from './users.repository.js';
import TicketsDAO from '../dao/tickets.dao.js';
import TicketRepository from './tickets.repository.js';
import ProductsDAO from '../dao/products.dao.js'; 
import ProductRepository from './products.repository.js';
import CartsDAO from '../dao/carts.dao.js';
import CartRepository from './carts.repository.js';

export const userService = new UserRepository(new UsersDAO());
export const ticketService = new TicketRepository(new TicketsDAO());
export const productService = new ProductRepository(new ProductsDAO());
export const cartService = new CartRepository(new CartsDAO());