import Cart from "#models/cart.model.js"
import Product from "#models/products.model.js";


export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            user: req.User.id
        }).populate("items.product")

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }


        return res.status(200).json({
            message: "Cart fetched successfully",
            cart
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


export const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                message: "No Product Found"
            })
        }


        if (!product.isActive) {
            return res.status(400).json({
                message: "Product Not Acitve"
            })
        }

        if (product.stock === 0) {
            return res.status(400).json({
                message: "Product Not Avaliable"
            })
        }

        let cart = await Cart.findOne({
            user: req.user.id
        });


        if (!cart) {
            cart = await Cart.create({
                user: req.user.id,
                items: []
            })
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );


        if (existingItem) {
            if (existingItem.quantity + quantity > product.stock) {
                return res.status(400).json({
                    message: "Insufficient Stock"
                });
            }

            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                product: productId,
                quantity: quantity
            });
        }
        await cart.save();

        return res.status(200).json({
            message: "Product Added To Cart Successfully",
            cart
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


export const removeItem = async (req, res) => {
    try {

        const productId = req.params.id


        if (!productId) {
            return res.status(400).json({
                message: "Product Did Not Found"
            })
        }

        const cart = await Cart.findOne({
            user: req.user.id
        })

        if (!cart) {
            return res.status(404).json({
                message: "Cart Not Found"
            });
        }

        const index = cart.items.findIndex(
            (item) => item.product.toString() === productId
        );

        if (index !== -1) {
            cart.items.splice(index, 1);
        }

        await cart.save();

        return res.status(200).json({
            message: "Product Removed",
            data: cart
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


export const updateCart = async (req, res) => {
    try {

    } catch (error) {

    }
}


export const clearCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            user: req.user.id
        });


        if (!cart) {
            return res.status(404).json({
                message: "Cart Not Found"
            });
        }


        cart.items = []

        await cart.save();
        return res.status(200).json({
            message: "Cart Cleared Successfully",
            cart
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}