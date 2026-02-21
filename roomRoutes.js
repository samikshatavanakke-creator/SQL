const express = require("express");
const router = express.Router();
const db = require("../db");

// Add Room
router.post("/", (req, res) => {
  const { room_number, room_type, price } = req.body;

  const sql =
    "INSERT INTO rooms (room_number, room_type, price) VALUES (?,?,?)";

  db.query(sql, [room_number, room_type, price], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Room Added Successfully",
      roomId: result.insertId
    });
  });
});

// Get All Rooms
router.get("/", (req, res) => {
  db.query("SELECT * FROM rooms", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Update Room Status
router.put("/:id", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE rooms SET status=? WHERE room_id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Room Status Updated" });
    }
  );
});

// Delete Room
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM rooms WHERE room_id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Room Deleted" });
  });
});

module.exports = router;