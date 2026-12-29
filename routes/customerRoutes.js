
const express = require("express");
const router = express.Router();

const {
    addCustomer,
    loginCustomer,
    getCustomers
} = require("../controllers/customerController");

router.post("/", addCustomer);
router.post("/login", loginCustomer);
router.get("/", getCustomers);

module.exports = router;
