import React from 'react';

const EquipmentCard = ({ equipment, onBook }) => {
  const { name, type, pricePerHour, pricePerDay, withDriver, driverCharge, rating, ownerId } = equipment;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      {/* Icon */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-48 flex items-center justify-center text-6xl">
        {type === 'tractor' && '🚜'}
        {type === 'rotavator' && '🔄'}
        {type === 'harvester' && '🌾'}
        {type === 'plough' && '⚙️'}
        {type === 'drill' && '🔨'}
        {!['tractor', 'rotavator', 'harvester', 'plough', 'drill'].includes(type) && '⚙️'}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{name}</h3>
        <p className="text-sm text-gray-500 mb-3 capitalize">Type: {type}</p>

        {/* Pricing */}
        <div className="bg-gray-50 p-3 rounded-lg mb-3">
          <p className="text-xl font-bold text-blue-600">₹{pricePerHour}/hour</p>
          <p className="text-sm text-gray-600">₹{pricePerDay}/day</p>
          {withDriver && (
            <p className="text-sm text-green-600 mt-2">
              With Driver: ₹{driverCharge}/day
            </p>
          )}
        </div>

        {/* Owner info */}
        {ownerId && (
          <p className="text-xs text-gray-600 mb-4">
            Owner: {ownerId.name}
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-600">⭐ {rating || 'New'}</span>
        </div>

        {/* Button */}
        <button
          onClick={() => onBook(equipment)}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default EquipmentCard;
