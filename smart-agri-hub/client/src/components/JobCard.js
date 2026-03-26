import React from 'react';

const JobCard = ({ job, onApply, isApplied = false }) => {
  const { title, description, jobType, wage, wageType, workersNeeded, location, farmerId } = job;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-4 border-l-4 border-purple-600">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500 capitalize">Type: {jobType}</p>
        </div>
        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
          {workersNeeded} Workers
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>

      {/* Wage */}
      <div className="bg-gray-50 p-3 rounded-lg mb-3">
        <p className="text-xl font-bold text-purple-600">₹{wage}</p>
        <p className="text-sm text-gray-600 capitalize">{wageType}</p>
      </div>

      {/* Location */}
      {location && (
        <p className="text-xs text-gray-600 mb-4">
          📍 {location.address || 'Location info'}
        </p>
      )}

      {/* Farmer info */}
      {farmerId && (
        <p className="text-xs text-gray-600 mb-4">
          Posted by: {farmerId.name}
        </p>
      )}

      {/* Apply button */}
      <button
        onClick={() => onApply(job)}
        disabled={isApplied}
        className={`w-full py-2 rounded-lg transition-colors font-semibold ${
          isApplied
            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
            : 'bg-purple-600 text-white hover:bg-purple-700'
        }`}
      >
        {isApplied ? '✓ Applied' : 'Apply Now'}
      </button>
    </div>
  );
};

export default JobCard;
