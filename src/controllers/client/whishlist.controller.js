import Wishlist from "#models/whistlist.model.js";

// GET - Fetch logged-in user's wishlist
export const getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({
            user: req.user.id
        }).populate("products");

        if (!wishlist || wishlist.products.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Wishlist is empty"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Wishlist fetched successfully",
            wishlist
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// REMOVE - Remove a single product from the wishlist
export const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;

        const wishlist = await Wishlist.findOneAndUpdate(
            { user: req.user.id },
            { $pull: { products: productId } },
            { new: true }
        ).populate("products");

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product removed from wishlist",
            wishlist
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE - Clear / delete the entire wishlist
export const deleteWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOneAndDelete({
            user: req.user.id
        });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Wishlist deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};