const Equipment = require('../models/Equipment');

exports.createEquipment = async (req, res) => {
  try {
    const { name, type, pricePerHour, pricePerDay, withDriver, driverCharge, description, latitude, longitude, address } = req.body;
    const { id: ownerId } = req.user;

    const equipment = new Equipment({
      name,
      type,
      pricePerHour,
      pricePerDay: pricePerDay || pricePerHour * 8,
      withDriver,
      driverCharge,
      description,
      ownerId,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude],
        address,
      },
    });

    await equipment.save();

    res.status(201).json({
      message: 'Equipment created successfully',
      equipment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNearbyEquipment = async (req, res) => {
  try {
    const { latitude, longitude, radius = 15, type } = req.query;

    const radiusInMeters = radius * 1000;

    const query = {
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: radiusInMeters,
        },
      },
      isActive: true,
    };

    if (type) {
      query.type = type;
    }

    const equipment = await Equipment.find(query)
      .populate('ownerId', 'name phone email')
      .limit(50);

    res.json({
      count: equipment.length,
      equipment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEquipmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const equipment = await Equipment.findById(id).populate('ownerId', 'name phone email location');

    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEquipment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, pricePerHour, pricePerDay, withDriver, driverCharge, description } = req.body;

    const equipment = await Equipment.findByIdAndUpdate(
      id,
      {
        name,
        pricePerHour,
        pricePerDay,
        withDriver,
        driverCharge,
        description,
      },
      { new: true }
    );

    res.json({
      message: 'Equipment updated successfully',
      equipment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEquipment = async (req, res) => {
  try {
    const { id } = req.params;
    await Equipment.findByIdAndUpdate(id, { isActive: false });

    res.json({ message: 'Equipment deactivated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOwnerEquipment = async (req, res) => {
  try {
    const { id: ownerId } = req.user;

    const equipment = await Equipment.find({ ownerId, isActive: true })
      .sort({ createdAt: -1 });

    res.json({
      count: equipment.length,
      equipment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.bookEquipment = async (req, res) => {
  try {
    const { equipmentId } = req.params;
    const { startDate, endDate, withDriver } = req.body;
    const { id: renterId } = req.user;

    const equipment = await Equipment.findById(equipmentId);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    // Calculate rental cost
    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
    const baseCost = equipment.pricePerDay * days;
    const driverCost = withDriver ? equipment.driverCharge * days : 0;
    const totalCost = baseCost + driverCost;

    res.json({
      message: 'Equipment booking request prepared',
      booking: {
        equipmentId,
        renterId,
        startDate,
        endDate,
        withDriver,
        baseCost,
        driverCost,
        totalCost,
        days,
      },
      note: 'In a complete system, this would create a booking record and send notification to equipment owner',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
