
const Customer = require("../models/customer");

// Add a new customer
const addCustomer = async (req, res) => {
    try {
        const customer = await Customer.create(req.body);

        res.status(201).json({
            message: "Customer added successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all customers
const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find();

        res.status(200).json(customers);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addCustomer,
    getCustomers
};
