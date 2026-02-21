const express = require("express");
const router = express.Router();
const db = require("../db");

// Register Customer
router.post("/register", (req, res) => {
  const { name, email, phone, password } = req.body;

  const sql = "INSERT INTO customers (name,email,phone,password) VALUES (?,?,?,?)";

  db.query(sql, [name, email, phone, password], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Customer Registered Successfully",
      customerId: result.insertId
    });
  });
});

// Get All Customers
router.get("/", (req, res) => {
  db.query("SELECT * FROM customers", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Delete Customer
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM customers WHERE customer_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Customer Deleted" });
    }
  );
});

module.exports = router;