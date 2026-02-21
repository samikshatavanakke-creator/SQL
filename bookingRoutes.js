const express = require("express");
const router = express.Router();
const db = require("../db");

// Book Room
router.post("/", (req, res) => {
  const { customer_id, room_id, check_in, check_out, total_amount } = req.body;

  const sql =
    "INSERT INTO bookings (customer_id, room_id, check_in, check_out, total_amount) VALUES (?,?,?,?,?)";

  db.query(
    sql,
    [customer_id, room_id, check_in, check_out, total_amount],
    (err, result) => {
      if (err) return res.status(500).json(err);

      // Update room status
      db.query(
        "UPDATE rooms SET status='booked' WHERE room_id=?",
        [room_id]
      );

      res.json({
        message: "Room Booked Successfully",
        bookingId: result.insertId
      });
    }
  );
});

// Get All Bookings
router.get("/", (req, res) => {
  const sql = `
    SELECT bookings.*, customers.name, rooms.room_number
    FROM bookings
    JOIN customers ON bookings.customer_id = customers.customer_id
    JOIN rooms ON bookings.room_id = rooms.room_id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Cancel Booking
router.delete("/:id", (req, res) => {
  const bookingId = req.params.id;

  db.query(
    "SELECT room_id FROM bookings WHERE booking_id=?",
    [bookingId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      const roomId = result[0].room_id;

      db.query("DELETE FROM bookings WHERE booking_id=?", [bookingId]);

      db.query("UPDATE rooms SET status='available' WHERE room_id=?", [
        roomId
      ]);

      res.json({ message: "Booking Cancelled" });
    }
  );
});

module.exports = router;