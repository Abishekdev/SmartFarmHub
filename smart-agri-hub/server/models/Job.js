const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    jobType: {
      type: String,
      enum: ['harvesting', 'irrigation', 'planting', 'weeding', 'spraying', 'other'],
      required: true,
    },
    wage: {
      type: Number,
      required: true,
      min: 0,
    },
    wageType: {
      type: String,
      enum: ['hourly', 'daily', 'fixed'],
      default: 'daily',
    },
    duration: {
      type: String,
      default: '1 day',
    },
    workersNeeded: {
      type: Number,
      default: 1,
      min: 1,
    },
    farmerId: {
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
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed', 'cancelled'],
      default: 'open',
    },
    applicants: [
      {
        workerId: mongoose.Schema.Types.ObjectId,
        status: {
          type: String,
          enum: ['pending', 'accepted', 'rejected', 'completed'],
          default: 'pending',
        },
        appliedAt: Date,
      },
    ],
    startDate: Date,
    endDate: Date,
    contactPhone: String,
  },
  { timestamps: true }
);

jobSchema.index({ 'location.coordinates': '2dsphere' });
jobSchema.index({ farmerId: 1, status: 1 });

module.exports = mongoose.model('Job', jobSchema);
