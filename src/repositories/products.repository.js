export default class ProductRepository {
    constructor(dao) {
        this.dao = dao;
    }
    getProductById = async (id) => { return await this.dao.getById(id); }
    updateProduct = async (id, product) => { return await this.dao.update(id, product); }
}