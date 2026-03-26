const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    type: {
      type: String,
      enum: ['tractor', 'rotavator', 'harvester', 'plough', 'drill', 'other'],
      required: true,
    },
    pricePerHour: {
      type: Number,
      required: true,
      min: 0,
    },
    pricePerDay: {
      type: Number,
      default: 0,
    },
    withDriver: {
      type: Boolean,
      default: false,
    },
    driverCharge: {
      type: Number,
      default: 0,
      min: 0,
    },
    images: [
      {
        url: String,
        uploadedAt: Date,
      },
    ],
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
      },
      address: String,
    },
    availability: [
      {
        date: Date,
        available: Boolean,
      },
    ],
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    totalRents: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

equipmentSchema.index({ 'location.coordinates': '2dsphere' });
equipmentSchema.index({ ownerId: 1, type: 1 });

module.exports = mongoose.model('Equipment', equipmentSchema);
