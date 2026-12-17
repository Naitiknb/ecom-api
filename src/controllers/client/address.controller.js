import Address from "#models/address.model.js"

export const getAddress = async (req, res) => {
    try {
        const address = await Address.find({
            user: req.user.id
        })

        if (address.length === 0) {
            return res.json({
                message: "No Address Found"
            })
        }

        return res.status(200).json({
            success: true,
            data: address
        })




    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}


export const createAddress = async (req, res) => {
    try {
        const {
            fullName,
            phone,
            addressLine,
            state,
            city,
            pincode,
            country,
            addressType,
            isDefault
        } = req.body;

        if (isDefault) {
            await Address.updateMany(
                { user: req.user.id },
                { isDefault: false }
            );
        }

        const address = await Address.create({
            user: req.user.id,
            fullName,
            phone,
            addressLine,
            state,
            city,
            pincode,
            country,
            addressType,
            isDefault
        });

        return res.status(201).json({
            success: true,
            message: "Address Created Successfully",
            data: address
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const updateAddress = async (req, res) => {
    try {
        const addressId = req.params.id;
        const {
            fullName,
            phone,
            addressLine,
            state,
            city,
            pincode,
            country,
            addressType,
            isDefault
        } = req.body;


        const existingAddress = await Address.findOne({
            _id: addressId,
            user: req.user.id
        });

        if (!existingAddress) {
            return res.status(404).json({
                success: false,
                message: "Address not found"
            });
        }

        if (isDefault) {
            await Address.updateMany(
                { user: req.user.id, _id: { $ne: addressId } },
                { isDefault: false }
            );
        }


        if (fullName !== undefined) existingAddress.fullName = fullName;
        if (phone !== undefined) existingAddress.phone = phone;
        if (addressLine !== undefined) existingAddress.addressLine = addressLine;
        if (state !== undefined) existingAddress.state = state;
        if (city !== undefined) existingAddress.city = city;
        if (pincode !== undefined) existingAddress.pincode = pincode;
        if (country !== undefined) existingAddress.country = country;
        if (addressType !== undefined) existingAddress.addressType = addressType;
        if (isDefault !== undefined) existingAddress.isDefault = isDefault;

        const updatedAddress = await existingAddress.save();

        return res.status(200).json({
            success: true,
            message: "Address Updated Successfully",
            data: updatedAddress
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const deleteAddress = async (req, res) => {
    try {
        const addressId = req.params.id;


        const deletedAddress = await Address.findOneAndDelete({
            _id: addressId,
            user: req.user.id
        });

        if (!deletedAddress) {
            return res.status(404).json({
                success: false,
                message: "Address not found"
            });
        }


        if (deletedAddress.isDefault) {
            await Address.findOneAndUpdate(
                { user: req.user.id },
                { isDefault: true },
                { sort: { createdAt: -1 } }
            );
        }

        return res.status(200).json({
            success: true,
            message: "Address Deleted Successfully",
            data: deletedAddress
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

