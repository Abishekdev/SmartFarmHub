import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGeolocation } from '../hooks/useGeolocation';

const Home = () => {
  const { location } = useGeolocation();
  const [stats, setStats] = useState({
    products: 1500,
    equipment: 300,
    jobs: 450,
    users: 5000,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">🌾 Welcome to SmartfarmHub</h1>
          <p className="text-xl mb-8">
            Connecting farmers, buyers, workers, and equipment providers in one powerful ecosystem
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/marketplace"
              className="px-8 py-3 bg-yellow-500 text-green-900 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors"
            >
              🛒 Explore Marketplace
            </Link>
            <Link
              to="/register"
              className="px-8 py-3 bg-white text-green-700 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Join Our Growing Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-2">🛒</div>
            <p className="text-2xl font-bold text-green-700">{stats.products}+</p>
            <p className="text-gray-600">Products Listed</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-2">🚜</div>
            <p className="text-2xl font-bold text-green-700">{stats.equipment}+</p>
            <p className="text-gray-600">Equipment Available</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-2">👨‍🌾</div>
            <p className="text-2xl font-bold text-green-700">{stats.jobs}+</p>
            <p className="text-gray-600">Jobs Posted</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-2">👥</div>
            <p className="text-2xl font-bold text-green-700">{stats.users}+</p>
            <p className="text-gray-600">Active Users</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🗺️</div>
              <h3 className="text-xl font-bold mb-2">Location-Based Search</h3>
              <p className="text-gray-600">
                Find nearby products, equipment, and jobs using GPS-based location services
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="text-xl font-bold mb-2">Smart Monitoring</h3>
              <p className="text-gray-600">
                Monitor soil moisture, temperature, and humidity with AI-powered recommendations
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">💼</div>
              <h3 className="text-xl font-bold mb-2">Direct Marketplace</h3>
              <p className="text-gray-600">
                Connect directly with buyers and sellers without intermediaries
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🚜</div>
              <h3 className="text-xl font-bold mb-2">Equipment Rental</h3>
              <p className="text-gray-600">
                Rent tractors, harvesters, and other equipment with or without drivers
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">👨‍💼</div>
              <h3 className="text-xl font-bold mb-2">Job Marketplace</h3>
              <p className="text-gray-600">
                Post farming jobs and hire workers for harvesting, irrigation, and more
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🌱</div>
              <h3 className="text-xl font-bold mb-2">Fertilizer Market</h3>
              <p className="text-gray-600">
                Browse fertilizers, seeds, and pesticides with crop-specific recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Farming?</h2>
          <p className="text-lg mb-8">
            Join thousands of farmers and agricultural professionals using SmartfarmHub
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-yellow-500 text-green-900 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors"
          >
            Sign Up Now
          </Link>
        </div>
      </section>

      {/* Location Info */}
      {location.latitude && (
        <section className="bg-blue-50 py-8 px-4">
          <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">
            📍 Your Location: {location.latitude.toFixed(4)}°N, {location.longitude.toFixed(4)}°E
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
