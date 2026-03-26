const mongoose = require('mongoose');

const plantMonitoringSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fieldName: {
      type: String,
      default: 'Field 1',
    },
    cropType: {
      type: String,
      required: true,
    },
    soilMoisture: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    temperature: {
      type: Number,
      default: null,
    },
    humidity: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    pH: {
      type: Number,
      default: null,
    },
    nitrogen: {
      type: Number,
      default: null,
    },
    alerts: [
      {
        type: String,
        level: {
          type: String,
          enum: ['low', 'medium', 'high'],
        },
        timestamp: Date,
        resolved: {
          type: Boolean,
          default: false,
        },
      },
    ],
    recommendations: [
      {
        type: String,
        category: {
          type: String,
          enum: ['fertilizer', 'irrigation', 'pest-control', 'general'],
        },
        timestamp: Date,
      },
    ],
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
      },
    },
    plantedDate: Date,
    expectedHarvestDate: Date,
    notes: String,
  },
  { timestamps: true }
);

plantMonitoringSchema.index({ farmerId: 1 });
plantMonitoringSchema.index({ 'location.coordinates': '2dsphere' });

module.exports = mongoose.model('PlantMonitoring', plantMonitoringSchema);
