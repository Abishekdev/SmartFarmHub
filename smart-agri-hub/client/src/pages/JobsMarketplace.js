import React, { useState, useEffect } from 'react';
import { jobService } from '../services/api';
import { useGeolocation } from '../hooks/useGeolocation';
import JobCard from '../components/JobCard';
import SkeletonGrid from '../components/SkeletonGrid';
import { useAuth } from '../hooks/useAuth';

const JobsMarketplace = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobType, setSelectedJobType] = useState('');
  const [appliedJobs, setAppliedJobs] = useState([]);
  const { location } = useGeolocation();
  const { user } = useAuth();

  const jobTypes = [
    'harvesting',
    'irrigation',
    'planting',
    'weeding',
    'spraying',
  ];

  useEffect(() => {
    fetchJobs();
  }, [location]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      if (location.latitude) {
        const response = await jobService.getNearbyJobs(
          location.latitude,
          location.longitude,
          25
        );
        setJobs(response.data.jobs || []);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (job) => {
    if (!user) {
      alert('Please login to apply for jobs');
      return;
    }

    try {
      await jobService.applyForJob(job._id);
      setAppliedJobs([...appliedJobs, job._id]);
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Error applying for job: ' + error.message);
    }
  };

  const filteredJobs = selectedJobType
    ? jobs.filter((j) => j.jobType === selectedJobType)
    : jobs;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">👨‍🌾 Farming Jobs</h1>
          <p className="text-gray-600">Find nearby farming jobs and start earning</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-lg font-semibold mb-4">Filter by Job Type</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedJobType('')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedJobType === ''
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Jobs
            </button>
            {jobTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedJobType(type)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
                  selectedJobType === type
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Jobs Grid */}
        {loading ? (
          <SkeletonGrid />
        ) : filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                onApply={handleApply}
                isApplied={appliedJobs.includes(job._id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">No jobs found in your area.</p>
          </div>
        )}

        {/* Results count */}
        <div className="mt-8 text-center text-gray-600">
          <p>Showing {filteredJobs.length} of {jobs.length} jobs</p>
        </div>
      </div>
    </div>
  );
};

export default JobsMarketplace;
