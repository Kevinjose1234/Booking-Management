const db = require("../config/db");

// =========================
// 1. GET ALL BOOKINGS
// =========================
exports.getAllBookings = (req, res) => {
  const sql = `
    SELECT 
      u.name,
      u.email,
      b.id,
      b.booking_date,
      s.seat_number
    FROM bookings b
    JOIN users u ON b.user_id = u.id
    JOIN seats s ON b.seat_id = s.id
    ORDER BY b.booking_date DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};


// =========================
// 2. BOOKINGS BY DATE
// =========================
exports.getBookingsByDate = (req, res) => {
  const { date } = req.query;

  const sql = `
    SELECT 
      u.name,
      u.email,
      b.booking_date,
      s.seat_number
    FROM bookings b
    JOIN users u ON b.user_id = u.id
    JOIN seats s ON b.seat_id = s.id
    WHERE b.booking_date = ?
  `;

  db.query(sql, [date], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};


// =========================
// 3. TOTAL BOOKINGS
// =========================
exports.getTotalBookings = (req, res) => {
  const sql = `SELECT COUNT(*) AS total FROM bookings`;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      total: result[0].total
    });
  });
};


// =========================
// 4. SEAT USAGE REPORT
// (FIXED - NO is_booked USED)
// =========================
exports.getSeatUsage = (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM seats) AS total_seats,
      (SELECT COUNT(DISTINCT seat_id) FROM bookings) AS booked_seats
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    const totalSeats = result[0].total_seats;
    const bookedSeats = result[0].booked_seats;

    res.json({
      total_seats: totalSeats,
      booked_seats: bookedSeats,
      available_seats: totalSeats - bookedSeats
    });
  });
};