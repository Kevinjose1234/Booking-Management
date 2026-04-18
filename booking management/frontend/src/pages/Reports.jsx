import { useEffect, useState } from "react";
import axios from "axios";

export default function Reports() {
  const token = localStorage.getItem("token");

  const [bookings, setBookings] = useState([]);
  const [total, setTotal] = useState(0);
  const [seats, setSeats] = useState({
    total_seats: 0,
    booked_seats: 0,
    available_seats: 0,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);

      const headers = { Authorization: token };

      const [all, totalRes, seatsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/reports/all", { headers }),
        axios.get("http://localhost:5000/api/reports/total", { headers }),
        axios.get("http://localhost:5000/api/reports/seats", { headers }),
      ]);

      setBookings(all.data || []);
      setTotal(totalRes.data?.total || 0);
      setSeats(
        seatsRes.data || {
          total_seats: 0,
          booked_seats: 0,
          available_seats: 0,
        }
      );
    } catch (err) {
      console.error("Reports API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">

      {/* Title */}
      <h2 className="mb-4 text-center fw-bold">
        📊 Reports Dashboard
      </h2>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm text-center p-3">
            <h5>Total Bookings</h5>
            <h3 className="text-primary">{total}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm text-center p-3">
            <h5>Booked Seats</h5>
            <h3 className="text-danger">{seats.booked_seats}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm text-center p-3">
            <h5>Available Seats</h5>
            <h3 className="text-success">{seats.available_seats}</h3>
          </div>
        </div>

      </div>

      {/* Seat Info Card */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">💺 Seat Summary</h5>

          <p className="mb-1">
            Total Seats: <strong>{seats.total_seats}</strong>
          </p>
          <p className="mb-1">
            Booked Seats: <strong>{seats.booked_seats}</strong>
          </p>
          <p className="mb-0">
            Available Seats: <strong>{seats.available_seats}</strong>
          </p>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="card shadow-sm">
        <div className="card-body">

          <h5 className="mb-3">📋 All Bookings</h5>

          {loading ? (
            <p className="text-muted">Loading reports...</p>
          ) : bookings.length === 0 ? (
            <p className="text-muted">No bookings found</p>
          ) : (
            <div className="table-responsive">

              <table className="table table-striped table-hover align-middle">

                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Date</th>
                    <th>Seat</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td>{b.name || "N/A"}</td>
                      <td>{b.email || "N/A"}</td>
                      <td>
                        {b.booking_date || b.date}
                      </td>
                      <td>
                        <span className="badge bg-primary">
                          {b.seat_number}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}