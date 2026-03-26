import React, { useState, useEffect } from 'react';
import { productService } from '../services/api';
import { useGeolocation } from '../hooks/useGeolocation';
import ProductCard from '../components/ProductCard';
import SkeletonGrid from '../components/SkeletonGrid';

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState({ min: 0, max: 100000 });
  const [selectedCategory, setSelectedCategory] = useState('agri');
  const { location } = useGeolocation();

  useEffect(() => {
    fetchProducts();
  }, [location]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      if (location.latitude) {
        const response = await productService.getNearbyProducts(
          location.latitude,
          location.longitude,
          20,
          selectedCategory
        );
        setProducts(response.data.products || []);
        setFilteredProducts(response.data.products || []);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    filterProducts(query, priceFilter);
  };

  const handlePriceChange = (e) => {
    const newPrice = { ...priceFilter, [e.target.name]: parseFloat(e.target.value) };
    setPriceFilter(newPrice);
    filterProducts(searchQuery, newPrice);
  };

  const filterProducts = (query, price) => {
    let filtered = products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query));
      const matchesPrice = p.price >= price.min && p.price <= price.max;
      return matchesSearch && matchesPrice;
    });
    setFilteredProducts(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🛒 Farmer Marketplace</h1>
          <p className="text-gray-600">Find fresh products directly from farmers near you</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold mb-2">Search Products</label>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search by name..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setLoading(true);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="agri">Agricultural Products</option>
                <option value="fertilizer">Fertilizers</option>
              </select>
            </div>

            {/* Min Price */}
            <div>
              <label className="block text-sm font-semibold mb-2">Min Price (₹)</label>
              <input
                type="number"
                name="min"
                value={priceFilter.min}
                onChange={handlePriceChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* Max Price */}
            <div>
              <label className="block text-sm font-semibold mb-2">Max Price (₹)</label>
              <input
                type="number"
                name="max"
                value={priceFilter.max}
                onChange={handlePriceChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>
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
                  console.log('View details:', p);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">No products found. Try adjusting your filters.</p>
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

export default Marketplace;
