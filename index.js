// backend/index.js

const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Connect Database
const db = new Database("data.db");

// ============================
// Create Rooms Table
// ============================
db.prepare(`
CREATE TABLE IF NOT EXISTS rooms(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_number TEXT,
    room_type TEXT,
    price INTEGER,
    status TEXT
)
`).run();

// ============================
// Create Bookings Table
// ============================
db.prepare(`
CREATE TABLE IF NOT EXISTS bookings(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    guest_name TEXT,
    room_id INTEGER,
    check_in TEXT,
    check_out TEXT
)
`).run();

// =====================================================
// ADD ROOM
// POST /rooms
// =====================================================
app.post("/rooms", (req, res) => {

    const { room_number, room_type, price } = req.body;

    if (!room_number || !room_type || !price) {
        return res.json({
            message: "Please fill all fields."
        });
    }

    const result = db.prepare(`
        INSERT INTO rooms(room_number, room_type, price, status)
        VALUES(?,?,?,?)
    `).run(
        room_number,
        room_type,
        price,
        "Available"
    );

    const room = db.prepare(`
        SELECT * FROM rooms
        WHERE id=?
    `).get(result.lastInsertRowid);

    res.json(room);

});

// =====================================================
// VIEW ALL ROOMS
// GET /rooms
// =====================================================
app.get("/rooms", (req, res) => {

    const rooms = db.prepare(`
        SELECT *
        FROM rooms
        ORDER BY id DESC
    `).all();

    res.json(rooms);

});

// =====================================================
// BOOK ROOM
// POST /bookings
// =====================================================
app.post("/bookings", (req, res) => {

    const {
        guest_name,
        room_id,
        check_in,
        check_out
    } = req.body;

    const room = db.prepare(`
        SELECT *
        FROM rooms
        WHERE id=?
    `).get(room_id);

    if (!room) {
        return res.json({
            message: "Room not found."
        });
    }

    if (room.status === "Booked") {
        return res.json({
            message: "Room already booked."
        });
    }

    const result = db.prepare(`
        INSERT INTO bookings(
        guest_name,
        room_id,
        check_in,
        check_out
        )
        VALUES(?,?,?,?)
    `).run(
        guest_name,
        room_id,
        check_in,
        check_out
    );

    db.prepare(`
        UPDATE rooms
        SET status='Booked'
        WHERE id=?
    `).run(room_id);

    const booking = db.prepare(`
        SELECT * FROM bookings
        WHERE id=?
    `).get(result.lastInsertRowid);

    res.json(booking);

});

// =====================================================
// VIEW BOOKINGS
// GET /bookings
// =====================================================
app.get("/bookings", (req, res) => {

    const bookings = db.prepare(`
        SELECT
        bookings.id,
        guest_name,
        room_number,
        room_type,
        check_in,
        check_out
        FROM bookings
        JOIN rooms
        ON bookings.room_id=rooms.id
        ORDER BY bookings.id DESC
    `).all();

    res.json(bookings);

});

// =====================================================
// CANCEL BOOKING
// DELETE /bookings/:id
// =====================================================
app.delete("/bookings/:id", (req, res) => {

    const id = req.params.id;

    const booking = db.prepare(`
        SELECT *
        FROM bookings
        WHERE id=?
    `).get(id);

    if (!booking) {
        return res.json({
            message: "Booking not found."
        });
    }

    db.prepare(`
        UPDATE rooms
        SET status='Available'
        WHERE id=?
    `).run(booking.room_id);

    db.prepare(`
        DELETE FROM bookings
        WHERE id=?
    `).run(id);

    res.json({
        message: "Booking Cancelled Successfully"
    });

});

// =====================================================
// START SERVER
// =====================================================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});