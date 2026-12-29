
const Order = require("../models/order");
const Customer = require("../models/customer");
const Product = require("../models/product");

// Place a new order
const addOrder = async (req, res) => {
    try {
        const { customer, items, deliveryAddress } = req.body;

        const customerExists = await Customer.findById(customer);

        if (!customerExists) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        if (!items || items.length === 0) {
            return res.status(400).json({
                message: "Order must contain at least one product"
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    message: "Invalid product quantity"
                });
            }

            orderItems.push({
                product: product._id,
                productName: product.name,
                price: product.price,
                quantity: quantity
            });

            totalAmount += product.price * quantity;
        }

        const order = await Order.create({
            customer,
            items: orderItems,
            totalAmount,
            deliveryAddress: deliveryAddress || customerExists.address
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("customer")
            .populate("items.product");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = {
    addOrder,
    getOrders
    
};
