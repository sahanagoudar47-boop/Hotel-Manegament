// frontend/src/App.jsx

import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Room Form
  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("");
  const [price, setPrice] = useState("");

  // Booking Form
  const [guestName, setGuestName] = useState("");
  const [roomId, setRoomId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Load Rooms
  async function loadRooms() {
    const res = await fetch(`${API_URL}/rooms`);
    const data = await res.json();
    setRooms(data);
  }

  // Load Bookings
  async function loadBookings() {
    const res = await fetch(`${API_URL}/bookings`);
    const data = await res.json();
    setBookings(data);
  }

  // Refresh Data
  function refresh() {
    loadRooms();
    loadBookings();
  }

  useEffect(() => {
    refresh();
  }, []);

  // Add Room
  async function addRoom() {
    if (!roomNumber || !roomType || !price) {
      alert("Fill all fields");
      return;
    }

    await fetch(`${API_URL}/rooms`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        room_number: roomNumber,
        room_type: roomType,
        price: price
      })
    });

    setRoomNumber("");
    setRoomType("");
    setPrice("");

    refresh();
  }

  // Book Room
  async function bookRoom() {
    if (!guestName || !roomId || !checkIn || !checkOut) {
      alert("Fill all fields");
      return;
    }

    await fetch(`${API_URL}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        guest_name: guestName,
        room_id: roomId,
        check_in: checkIn,
        check_out: checkOut
      })
    });

    setGuestName("");
    setRoomId("");
    setCheckIn("");
    setCheckOut("");

    refresh();
  }

  // Cancel Booking
  async function cancelBooking(id) {
    await fetch(`${API_URL}/bookings/${id}`, {
      method: "DELETE"
    });

    refresh();
  }

  return (
    <div className="container">

      <h1>🏨 Hotel Management System</h1>

      {/* Add Room */}

      <div className="card">

        <h2>Add Room</h2>

        <input
          placeholder="Room Number"
          value={roomNumber}
          onChange={(e) => setRoomNumber(e.target.value)}
        />

        <input
          placeholder="Room Type"
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addRoom}>Add Room</button>

      </div>

      {/* Rooms */}

      <div className="card">

        <h2>Available Rooms</h2>

        {rooms.map(room => (

          <div key={room.id} className="room">

            <p>
              <b>Room:</b> {room.room_number}
            </p>

            <p>
              <b>Type:</b> {room.room_type}
            </p>

            <p>
              <b>Price:</b> ₹{room.price}
            </p>

            <p>
              <b>Status:</b> {room.status}
            </p>

          </div>

        ))}

      </div>

      {/* Booking */}

      <div className="card">

        <h2>Book Room</h2>

        <input
          placeholder="Guest Name"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />

        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />

        <button onClick={bookRoom}>Book Room</button>

      </div>

      {/* Bookings */}

      <div className="card">

        <h2>Bookings</h2>

        {bookings.map(booking => (

          <div key={booking.id} className="booking">

            <p><b>Guest:</b> {booking.guest_name}</p>

            <p><b>Room:</b> {booking.room_number}</p>

            <p><b>Type:</b> {booking.room_type}</p>

            <p><b>Check In:</b> {booking.check_in}</p>

            <p><b>Check Out:</b> {booking.check_out}</p>

            <button
              className="delete"
              onClick={() => cancelBooking(booking.id)}
            >
              Cancel Booking
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;