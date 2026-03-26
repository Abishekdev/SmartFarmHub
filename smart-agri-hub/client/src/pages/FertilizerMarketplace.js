import React, { useState, useEffect } from 'react';
import { productService } from '../services/api';
import { useGeolocation } from '../hooks/useGeolocation';
import ProductCard from '../components/ProductCard';
import SkeletonGrid from '../components/SkeletonGrid';

const FertilizerMarketplace = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cropFilter, setCropFilter] = useState('');
  const { location } = useGeolocation();

  const cropTypes = ['rice', 'wheat', 'corn', 'vegetables', 'sugarcane', 'cotton'];

  useEffect(() => {
    fetchFertilizers();
  }, [location]);

  const fetchFertilizers = async () => {
    try {
      setLoading(true);
      if (location.latitude) {
        const response = await productService.getNearbyProducts(
          location.latitude,
          location.longitude,
          25,
          'fertilizer'
        );
        setProducts(response.data.products || []);
        setFilteredProducts(response.data.products || []);
      }
    } catch (error) {
      console.error('Error fetching fertilizers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCropFilter = (crop) => {
    setCropFilter(crop);
    if (crop === '') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.cropType === crop));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🌱 Fertilizers & Seeds</h1>
          <p className="text-gray-600">Find fertilizers, seeds, and pesticides for your crops</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-lg font-semibold mb-4">Filter by Crop Type</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCropFilter('')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                cropFilter === ''
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Products
            </button>
            {cropTypes.map((crop) => (
              <button
                key={crop}
                onClick={() => handleCropFilter(crop)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
                  cropFilter === crop
                    ? 'bg-yellow-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {crop}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <SkeletonGrid />
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onViewDetails={(p) => {
                  alert(`Viewing details for ${p.name}\nUsage: ${p.usageDetails || 'N/A'}`);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">No fertilizers found for this crop type.</p>
          </div>
        )}

        {/* Results count */}
        <div className="mt-8 text-center text-gray-600">
          <p>Showing {filteredProducts.length} of {products.length} products</p>
        </div>
      </div>
    </div>
  );
};

export default FertilizerMarketplace;
