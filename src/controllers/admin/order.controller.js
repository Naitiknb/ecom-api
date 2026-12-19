import Order from "#models/orders.model.js"


export const getAllOrders = async (req, res) => {
    try {

        const order = await Order.find()


        return res.status(200).json({
            success: true,
            count: order.length,
            data: order
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch Orders",
        });
    }
}


export const getOrderDetails = async (req, res) => {
    try {
        const userId = req.user.id;
        const orderId = req.params.id;

        const order = await Order.findOne({
            _id: orderId,
            user: userId
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const updateOrderStatus = async (req, res) => {
    try {
        const orderId = req.params.id

        const { orderStatus } = req.body

        const allowedStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { orderStatus },
            { new: true, runValidators: true }
        );


        if (!updatedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order: updatedOrder
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


export const getUserOrderHistory = async (req, res) => {
    try {
        const UserId = req.user.id
        const orderId = req.params.id


        const orderHistory = await Order.find({ user: userId }).sort({
            createdAt: -1
        });

        if (!orderHistory || orderHistory.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No orders found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Order history fetched successfully",
            orders: orderHistory
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

}