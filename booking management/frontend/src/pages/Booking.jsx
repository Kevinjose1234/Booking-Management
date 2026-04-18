import { useState, useEffect } from "react";
import axios from "axios";

export default function Booking() {
  const [date, setDate] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/api/bookings", {
        headers: { Authorization: token },
      });

      setBookings(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async () => {
    if (!date) {
      alert("Please select a date");
      return;
    }

    try {
      setCreating(true);

      const res = await axios.post(
        "http://localhost:5000/api/bookings",
        { date },
        { headers: { Authorization: token } }
      );

      alert("Seat booked: " + res.data.seatNumber);

      fetchBookings();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setCreating(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="container py-5">

      {/* Title */}
      <h2 className="text-center mb-4 fw-bold">
        🎟️ Booking System
      </h2>

      {/* Booking Card */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <div className="row g-3 align-items-center">

            {/* Date Input */}
            <div className="col-md-8">
              <input
                type="date"
                className="form-control"
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            {/* Button */}
            <div className="col-md-4 d-grid">
              <button
                className="btn btn-primary"
                onClick={createBooking}
                disabled={creating}
              >
                {creating ? "Booking..." : "Book Seat"}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Booking List */}
      <h4 className="mb-3">📋 Your Bookings</h4>

      <div className="card shadow-sm">
        <div className="card-body">

          {loading ? (
            <p className="text-muted">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p className="text-muted">No bookings found</p>
          ) : (
            <ul className="list-group list-group-flush">
              {bookings.map((b) => (
                <li
                  key={b.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>Seat #{b.seat_number}</strong>
                    <div className="text-muted small">
                      {new Date(b.booking_date)
                        .toISOString()
                        .split("T")[0]}
                    </div>
                  </div>

                  <span className="badge bg-success">
                    Confirmed
                  </span>
                </li>
              ))}
            </ul>
          )}

        </div>
      </div>

    </div>
  );
}