import { productModel } from '../models/product.model.js';

export default class ProductsDAO {
    async getById(id) {
        return await productModel.findById(id);
    }
    async update(id, product) {
        return await productModel.findByIdAndUpdate(id, product);
    }
}