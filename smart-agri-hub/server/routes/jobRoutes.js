const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, jobController.createJob);
router.get('/nearby', jobController.getNearbyJobs);
router.get('/farmer/my-jobs', authMiddleware, jobController.getFarmerJobs);
router.get('/my-applications', authMiddleware, jobController.getMyApplications);
router.get('/:id', jobController.getJobById);
router.put('/:id', authMiddleware, jobController.updateJob);
router.post('/:jobId/apply', authMiddleware, jobController.applyForJob);
router.put('/:jobId/applicant/:applicantId', authMiddleware, jobController.updateJobStatus);

module.exports = router;
