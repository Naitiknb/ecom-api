import Address from "#models/address.model.js";
import Cart from "#models/cart.model.js"
import Order from "#models/orders.model.js"
import Product from "#models/products.model.js";

export const getMyOrder = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).populate("items.product")

        if (!orders || orders.length === 0) {
            return res.status(404).json({
                message: "No Orders Found"
            });
        }
        return res.status(200).json({
            message: "My Orders Fetched Successfully",
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });

    }
}

export const getOrderById = async (req, res) => {
    try {

        const orderId = req.params.id

        const order = await Order.findOne({
            _id: orderId,
            user: req.user.id
        }).populate("items.product")


        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        return res.status(200).json({
            message: "Order fetched successfully",
            order
        });


    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

export const placeOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const { addressId, paymentMethod } = req.body;

        const address = await Address.findOne({
            _id: addressId,
            user: userId
        });

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "No Address Found"
            });
        }

        const cart = await Cart.findOne({
            user: userId
        }).populate("items.product");

        if (!cart || cart.items.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Cart is empty"
            });
        }


        let totalAmount = 0;
        const orderItems = [];



        for (const item of cart.items) {
            const product = item.product
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product no longer exists"
                });
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${product.name}`
                });
            }

            totalAmount += product.price * item.quantity;

            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });
        }

        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalAmount,
            shippingAddress: {
                fullName: address.fullName,
                phone: address.phone,
                addressLine: address.addressLine,
                city: address.city,
                state: address.state,
                pincode: address.pincode,
                country: address.country
            },
            paymentMethod
        })

        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: -item.quantity }
            });
        }

        cart.items = [];
        await cart.save();

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const cancelOrder = async (req, res) => {
    try {
        const userId = req.user.id
        const orderId = req.params.id

        const order = await Order.findOne({
            _id: orderId,
            user: userId,
        })

        if (!order) {
            return res.status(404).json(
                { success: false, message: "Order not found" })
        }

        if (order.status === "cancelled") {
            return res.status(400).json({
                message: "Order is already cancelled"
            })
        }

        if (order.status === "shipped" || order.status === "delivered") {
            return res.status(400).json({
                message: "Cannot cancel an order that has already been shipped or delivered"
            })
        }


        for (const item of order.items) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: item.quantity }
            });
        }

        order.status = "cancelled"
        await order.save()


        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully",
            order
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}





