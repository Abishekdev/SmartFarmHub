const Job = require('../models/Job');

exports.createJob = async (req, res) => {
  try {
    const { title, description, jobType, wage, wageType, duration, workersNeeded, startDate, endDate, latitude, longitude, address, contactPhone } = req.body;
    const { id: farmerId } = req.user;

    const job = new Job({
      title,
      description,
      jobType,
      wage,
      wageType,
      duration,
      workersNeeded,
      farmerId,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude],
        address,
      },
      startDate,
      endDate,
      contactPhone,
    });

    await job.save();

    res.status(201).json({
      message: 'Job posted successfully',
      job,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNearbyJobs = async (req, res) => {
  try {
    const { latitude, longitude, radius = 20, jobType } = req.query;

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
      status: 'open',
    };

    if (jobType) {
      query.jobType = jobType;
    }

    const jobs = await Job.find(query)
      .populate('farmerId', 'name phone email location farmDetails')
      .limit(50);

    res.json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id).populate('farmerId', 'name phone email location');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { id: workerId } = req.user;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = job.applicants.find(
      (app) => app.workerId.toString() === workerId
    );

    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    job.applicants.push({
      workerId,
      status: 'pending',
      appliedAt: new Date(),
    });

    await job.save();

    res.json({
      message: 'Application submitted successfully',
      job,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateJobStatus = async (req, res) => {
  try {
    const { jobId, applicantId } = req.params;
    const { status } = req.body;
    const { id: farmerId } = req.user;

    const job = await Job.findById(jobId);
    if (!job || job.farmerId.toString() !== farmerId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const applicant = job.applicants.find(
      (app) => app._id.toString() === applicantId
    );

    if (!applicant) {
      return res.status(404).json({ message: 'Application not found' });
    }

    applicant.status = status;

    if (status === 'accepted') {
      job.status = 'in-progress';
    }

    await job.save();

    res.json({
      message: `Application ${status} successfully`,
      job,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFarmerJobs = async (req, res) => {
  try {
    const { id: farmerId } = req.user;

    const jobs = await Job.find({ farmerId })
      .sort({ createdAt: -1 });

    res.json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const { id: workerId } = req.user;

    const applications = await Job.find({
      'applicants.workerId': workerId,
    }).populate('farmerId', 'name phone email location');

    res.json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, wage, wageType, status } = req.body;

    const job = await Job.findByIdAndUpdate(
      id,
      { title, description, wage, wageType, status },
      { new: true }
    );

    res.json({
      message: 'Job updated successfully',
      job,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
