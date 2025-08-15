const Room = require('../models/room');

// @desc Get all rooms
// @route GET /api/rooms
// @access Public
exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (err) {
    console.error('Error fetching rooms:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Get single room by ID
// @route GET /api/rooms/:id
// @access Public
exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.json(room);
  } catch (err) {
    console.error('Error fetching room by ID:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Create a new room
// @route POST /api/rooms
// @access Admin
exports.createRoom = async (req, res) => {
  try {
    const { title, description, price, capacity, amenities, images } = req.body;

    // Validation
    if (!title || !description || !price || !capacity) {
      return res.status(400).json({ message: 'Title, description, price, and capacity are required' });
    }

    const room = await Room.create({
      title,
      description,
      price,
      capacity,
      amenities: amenities || [],
      images: images || []
    });

    res.status(201).json(room);
  } catch (err) {
    console.error('Error creating room:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Update room
// @route PUT /api/rooms/:id
// @access Admin
exports.updateRoom = async (req, res) => {
  try {
    const updates = req.body;
    const room = await Room.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json(room);
  } catch (err) {
    console.error('Error updating room:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc Delete room
// @route DELETE /api/rooms/:id
// @access Admin
exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json({ message: 'Room deleted successfully' });
  } catch (err) {
    console.error('Error deleting room:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
