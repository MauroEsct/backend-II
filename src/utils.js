import bcrypt from 'bcrypt';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// registro
export const createHash = (password) => bcrypt.hashSync(password, bcrypt.genSaltSync(10));

//login
export const isValidPassword = (user, password) => bcrypt.compareSync(password, user.password);

export default __dirname;