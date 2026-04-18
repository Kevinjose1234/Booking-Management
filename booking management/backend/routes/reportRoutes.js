const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const reportController = require("../controllers/reportController");

// Admin reports
router.get("/all", auth, reportController.getAllBookings);
router.get("/by-date", auth, reportController.getBookingsByDate);
router.get("/total", auth, reportController.getTotalBookings);
router.get("/seats", auth, reportController.getSeatUsage);

module.exports = router;