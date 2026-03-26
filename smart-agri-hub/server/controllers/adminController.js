const User = require('../models/User');
const Product = require('../models/Product');
const Equipment = require('../models/Equipment');
const Job = require('../models/Job');
const PlantMonitoring = require('../models/PlantMonitoring');

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const farmers = await User.countDocuments({ role: 'farmer' });
    const buyers = await User.countDocuments({ role: 'buyer' });
    const workers = await User.countDocuments({ role: 'worker' });
    const admins = await User.countDocuments({ role: 'admin' });

    const totalProducts = await Product.countDocuments();
    const activeProducts = await Product.countDocuments({ status: 'available' });
    const soldProducts = await Product.countDocuments({ status: 'sold' });

    const totalEquipment = await Equipment.countDocuments();
    const activeEquipment = await Equipment.countDocuments({ isActive: true });

    const totalJobs = await Job.countDocuments();
    const openJobs = await Job.countDocuments({ status: 'open' });
    const completedJobs = await Job.countDocuments({ status: 'completed' });

    const totalMonitoringRecords = await PlantMonitoring.countDocuments();

    res.json({
      users: {
        total: totalUsers,
        farmers,
        buyers,
        workers,
        admins,
      },
      products: {
        total: totalProducts,
        active: activeProducts,
        sold: soldProducts,
      },
      equipment: {
        total: totalEquipment,
        active: activeEquipment,
      },
      jobs: {
        total: totalJobs,
        open: openJobs,
        completed: completedJobs,
      },
      monitoring: {
        totalRecords: totalMonitoringRecords,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRecentActivity = async (req, res) => {
  try {
    const recentProducts = await Product.find()
      .populate('sellerId', 'name role')
      .sort({ createdAt: -1 })
      .limit(10);

    const recentJobs = await Job.find()
      .populate('farmerId', 'name farmDetails')
      .sort({ createdAt: -1 })
      .limit(10);

    const recentEquipment = await Equipment.find()
      .populate('ownerId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      recentProducts,
      recentJobs,
      recentEquipment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { role, page = 1, limit = 20 } = req.query;

    const skip = (page - 1) * limit;

    const query = {};
    if (role) query.role = role;

    const users = await User.find(query)
      .select('-password')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
      users,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;

    const skip = (page - 1) * limit;

    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const products = await Product.find(query)
      .populate('sellerId', 'name email phone')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    res.json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { status: 'removed' },
      { new: true }
    );

    // Log removal for audit
    console.log(`Product ${id} removed by admin. Reason: ${reason}`);

    res.json({
      message: 'Product removed successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    // Log removal for audit
    console.log(`User ${id} deactivated by admin. Reason: ${reason}`);

    res.json({
      message: 'User deactivated successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSystemStats = async (req, res) => {
  try {
    // User stats by role
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    // Products by category
    const productsByCategory = await Product.aggregate([
      { $match: { status: 'available' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);

    // Equipment by type
    const equipmentByType = await Equipment.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
    ]);

    // Jobs by status
    const jobsByStatus = await Job.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Average ratings
    const productRatings = await Product.aggregate([
      { $group: { _id: null, averageRating: { $avg: '$rating' } } },
    ]);

    const equipmentRatings = await Equipment.aggregate([
      { $group: { _id: null, averageRating: { $avg: '$rating' } } },
    ]);

    res.json({
      usersByRole,
      productsByCategory,
      equipmentByType,
      jobsByStatus,
      productAverageRating: productRatings[0]?.averageRating || 0,
      equipmentAverageRating: equipmentRatings[0]?.averageRating || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
