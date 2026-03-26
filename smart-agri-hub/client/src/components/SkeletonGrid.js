import React from 'react';

const LoadingSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
    <div className="bg-gray-200 h-6 rounded mb-2"></div>
    <div className="bg-gray-200 h-4 rounded mb-2 w-3/4"></div>
    <div className="bg-gray-200 h-10 rounded"></div>
  </div>
);

const SkeletonGrid = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(count)].map((_, i) => (
      <LoadingSkeleton key={i} />
    ))}
  </div>
);

export default SkeletonGrid;
