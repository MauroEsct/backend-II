router.post('/:cid/purchase', 
    passport.authenticate('jwt', { session: false }), 
    authorization('user'),
    async (req, res) => {
        try {
            const cart = await cartService.getCartById(req.params.cid);
            if (!cart) return res.status(404).send({ status: "error", error: "Carrito no encontrado" });

            let totalAmount = 0;
            const unprocessedProducts = [];

            for (const item of cart.products) {
                const productInDB = await productService.getProductById(item.product._id);
                
                if (productInDB.stock >= item.quantity) {
                    productInDB.stock -= item.quantity;
                    await productService.updateProduct(productInDB._id, productInDB);
                    totalAmount += productInDB.price * item.quantity;
                } else {
                    unprocessedProducts.push(item.product._id);
                }
            }

            if (totalAmount > 0) {
                await ticketService.createTicket({
                    code: uuidv4(),
                    amount: totalAmount,
                    purchaser: req.user.email
                });
            }

            const remainingProducts = cart.products.filter(item => 
                unprocessedProducts.some(id => id.equals(item.product._id))
            );
            await cartService.updateCart(req.params.cid, remainingProducts);

            res.send({ 
                status: "success", 
                message: totalAmount > 0 ? "Compra finalizada" : "No se procesó ningún producto por falta de stock",
                unprocessedProducts 
            });
        } catch (error) {
            res.status(500).send({ status: "error", error: error.message });
        }
    }
);