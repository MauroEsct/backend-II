export default class CartsDAO {
    async getById(id) {
        return await cartModel.findById(id).populate('products.product');
    }
    async update(id, products) {
        return await cartModel.findByIdAndUpdate(id, { products });
    }
}