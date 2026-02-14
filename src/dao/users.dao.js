import { userModel } from '../models/user.model.js';

export default class UsersDAO {
    // Busca un usuario por email
    async getByEmail(email) {
        return await userModel.findOne({ email });
    }

    // Busca un usuario por ID
    async getById(id) {
        return await userModel.findById(id);
    }

    // Crea un nuevo usuario
    async save(user) {
        return await userModel.create(user);
    }
}