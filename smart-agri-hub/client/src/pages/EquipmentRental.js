import React, { useState, useEffect } from 'react';
import { equipmentService } from '../services/api';
import { useGeolocation } from '../hooks/useGeolocation';
import EquipmentCard from '../components/EquipmentCard';
import SkeletonGrid from '../components/SkeletonGrid';

const EquipmentRental = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('');
  const { location } = useGeolocation();

  const equipmentTypes = ['tractor', 'rotavator', 'harvester', 'plough', 'drill'];

  useEffect(() => {
    fetchEquipment();
  }, [location]);

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      if (location.latitude) {
        const response = await equipmentService.getNearbyEquipment(
          location.latitude,
          location.longitude,
          20
        );
        setEquipment(response.data.equipment || []);
      }
    } catch (error) {
      console.error('Error fetching equipment:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEquipment = selectedType
    ? equipment.filter((e) => e.type === selectedType)
    : equipment;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🚜 Equipment Rental</h1>
          <p className="text-gray-600">Rent tractors, harvesters, and other farm equipment</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-lg font-semibold mb-4">Filter by Equipment Type</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedType('')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedType === ''
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Equipment
            </button>
            {equipmentTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
                  selectedType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment Grid */}
        {loading ? (
          <SkeletonGrid />
        ) : filteredEquipment.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((eq) => (
              <EquipmentCard
                key={eq._id}
                equipment={eq}
                onBook={(e) => {
                  alert(`Booking request for ${e.name} prepared. Contact owner for confirmation.`);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">
              No equipment available in your area. Try expanding the search radius.
            </p>
          </div>
        )}

        {/* Results count */}
        <div className="mt-8 text-center text-gray-600">
          <p>Showing {filteredEquipment.length} of {equipment.length} equipment</p>
        </div>
      </div>
    </div>
  );
};

export default EquipmentRental;
