const Reservation = require('../models/reservation');
const Room = require('../models/room');

// @desc Create a reservation
// @route POST /api/reservations
// @access Private
exports.createReservation = async (req, res) => {
  try {
    const { room, date, totalPrice } = req.body;

    // Validate required fields
    if (!room || !date || !totalPrice) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if room exists
    const existingRoom = await Room.findById(room);
    if (!existingRoom) {
      return res.status(404).json({ message: 'Room not found' });
    }

    // Normalize date to start of day
    const reservationDate = new Date(date);
    reservationDate.setHours(0, 0, 0, 0);

    // Check for date conflict
    const conflict = await Reservation.findOne({
      room,
      date: reservationDate
    });
    if (conflict) {
      return res.status(400).json({ message: 'Room already reserved for this date' });
    }

    // Create reservation
    const reservation = await Reservation.create({
      user: req.user._id,
      room,
      date: reservationDate,
      totalPrice,
      status: 'pending'
    });

    res.status(201).json(reservation);
  } catch (err) {
    console.error('Error creating reservation:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Get current user's reservations
// @route GET /api/reservations/mine
// @access Private
exports.getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id })
      .populate('room');
    res.json(reservations);
  } catch (err) {
    console.error('Error fetching user reservations:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Get all reservations (admin)
// @route GET /api/reservations
// @access Admin
exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate('user', 'name email')
      .populate('room');
    res.json(reservations);
  } catch (err) {
    console.error('Error fetching all reservations:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Get reservation by ID (ticket view)
// @route GET /api/reservations/:id
// @access Private (owner or admin)
exports.getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('user', 'name email')
      .populate('room');

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // Allow only owner or admin
    if (
      reservation.user._id.toString() !== req.user._id.toString() &&
      !req.user.isAdmin
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(reservation);
  } catch (err) {
    console.error('Error fetching reservation by ID:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Update reservation status (admin)
// @route PUT /api/reservations/:id/status
// @access Admin
exports.updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Validate status
    if (!['pending', 'confirmed', 'canceled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    reservation.status = status;
    await reservation.save();

    res.json({ message: `Reservation status updated to ${status}`, reservation });
  } catch (err) {
    console.error('Error updating reservation status:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
