const db = require("../config/db");

exports.createBooking = (req, res) => {
  const { date } = req.body;
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (!date) {
    return res.status(400).json({ message: "Date is required" });
  }

  // Step 1: find first available seat (not booked on that date)
  const findSeat = `
    SELECT s.* FROM seats s
    WHERE s.id NOT IN (
      SELECT seat_id FROM bookings WHERE booking_date = ?
    )
    LIMIT 1
  `;

  db.query(findSeat, [date], (err, seats) => {
    if (err) return res.status(500).json(err);

    if (seats.length === 0) {
      return res.status(400).json({ message: "No seats available" });
    }

    const seat = seats[0];

    // Step 2: insert booking
    const insert = `
      INSERT INTO bookings (user_id, seat_id, booking_date)
      VALUES (?, ?, ?)
    `;

    db.query(insert, [userId, seat.id, date], (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Booking created",
        seatNumber: seat.seat_number
      });
    });
  });
};

exports.getBookings = (req, res) => {
  const userId = req.user.id;

  
  const sql = `
  SELECT bookings.id, bookings.booking_date, seats.seat_number
  FROM bookings
  JOIN seats ON bookings.seat_id = seats.id
  WHERE bookings.user_id = user_id
`;
  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};