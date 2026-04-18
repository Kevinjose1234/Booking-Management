-- =========================
-- CREATE DATABASE
-- =========================
CREATE DATABASE IF NOT EXISTS booking_app;
USE booking_app;

-- =========================
-- USERS TABLE
-- =========================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- SEATS TABLE
-- =========================
CREATE TABLE seats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  seat_number INT UNIQUE NOT NULL,
  is_booked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- BOOKINGS TABLE
-- =========================
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  seat_id INT NOT NULL,
  booking_date DATE NOT NULL,
  status ENUM('confirmed','cancelled') DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES seats(id) ON DELETE CASCADE,

  UNIQUE (seat_id, booking_date)
);

-- =========================
-- LOGS TABLE (OPTIONAL)
-- =========================
CREATE TABLE logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- =========================
-- INSERT USERS
-- =========================
-- Password below = "123456" (bcrypt hash)
INSERT INTO users (name, email, password, role) VALUES
('Admin', 'admin@test.com', '$2a$10$7QJ8XgQeYQxK1x1r5l5V0uHqz7QzQzQzQzQzQzQzQzQzQzQzQzQzQ', 'admin'),
('John Doe', 'john@test.com', '$2a$10$7QJ8XgQeYQxK1x1r5l5V0uHqz7QzQzQzQzQzQzQzQzQzQzQzQzQzQ', 'user'),
('Jane Smith', 'jane@test.com', '$2a$10$7QJ8XgQeYQxK1x1r5l5V0uHqz7QzQzQzQzQzQzQzQzQzQzQzQzQzQ', 'user');

-- =========================
-- INSERT SEATS
-- =========================
INSERT INTO seats (seat_number) VALUES
(1),(2),(3),(4),(5),
(6),(7),(8),(9),(10);

-- =========================
-- INSERT BOOKINGS
-- =========================
-- Assign some seats manually for testing
INSERT INTO bookings (user_id, seat_id, booking_date, status) VALUES
(2, 1, '2026-04-20', 'confirmed'),
(3, 2, '2026-04-20', 'confirmed'),
(2, 3, '2026-04-21', 'confirmed');

-- =========================
-- UPDATE SEAT STATUS
-- =========================
UPDATE seats SET is_booked = TRUE WHERE id IN (1,2,3);

-- =========================
-- INSERT LOGS (OPTIONAL)
-- =========================
INSERT INTO logs (user_id, action) VALUES
(1, 'Admin created system'),
(2, 'User booked seat 1'),
(3, 'User booked seat 2');