import React from 'react';

const ProductCard = ({ product, onViewDetails }) => {
  const { name, price, quantity, unit, images, rating, location } = product;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      {/* Image */}
      <div className="relative bg-gray-200 h-48 overflow-hidden">
        {images && images.length > 0 ? (
          <img
            src={images[0].url}
            alt={name}
            className="w-full h-full object-cover hover:scale-110 transition-transform"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🌾</div>
        )}
        <div className="absolute top-2 right-2 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          ⭐ {rating || 'New'}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{name}</h3>

        {/* Price and Quantity */}
        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-2xl font-bold text-green-700">₹{price}</p>
            <p className="text-sm text-gray-500">
              {quantity} {unit}
            </p>
          </div>
        </div>

        {/* Location */}
        {location && (
          <p className="text-xs text-gray-600 mb-4">
            📍 {location.address || 'Location info'}
          </p>
        )}

        {/* Button */}
        <button
          onClick={() => onViewDetails(product)}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
