const express = require('express');
const router = express.Router();
const {
  createReservation,
  getMyReservations,
  getAllReservations,
  getReservationById
} = require('../controllers/reservationController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { updateReservationStatus } = require('../controllers/reservationController');




// Private routes
router.post('/', protect, createReservation);
router.get('/mine', protect, getMyReservations);
router.get('/:id', protect, getReservationById);

// Admin route
router.get('/', protect, admin, getAllReservations);
router.put('/:id/status', protect, admin, updateReservationStatus);

module.exports = router;
