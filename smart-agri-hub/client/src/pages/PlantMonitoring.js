import React, { useState, useEffect } from 'react';
import { monitoringService } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const PlantMonitoring = () => {
  const [monitoringData, setMonitoringData] = useState([]);
  const [selectedField, setSelectedField] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fieldName: '',
    cropType: 'rice',
    soilMoisture: '',
    temperature: '',
    humidity: '',
  });

  useEffect(() => {
    if (user) fetchMonitoringData();
  }, [user]);

  const fetchMonitoringData = async () => {
    try {
      setLoading(true);
      const response = await monitoringService.getMonitoringByFarmer();
      setMonitoringData(response.data.monitoring || []);
      if (response.data.monitoring?.length > 0) {
        setSelectedField(response.data.monitoring[0]);
      }
    } catch (error) {
      console.error('Error fetching monitoring data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateField = async (e) => {
    e.preventDefault();
    try {
      await monitoringService.createMonitoring(formData);
      setShowForm(false);
      setFormData({
        fieldName: '',
        cropType: 'rice',
        soilMoisture: '',
        temperature: '',
        humidity: '',
      });
      fetchMonitoringData();
    } catch (error) {
      alert('Error creating monitoring record: ' + error.message);
    }
  };

  const getHealthColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getHealthBgColor = (score) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    if (score >= 40) return 'bg-orange-100';
    return 'bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">🌿 Plant Monitoring</h1>
            <p className="text-gray-600">Monitor crop health and get AI-powered recommendations</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
          >
            {showForm ? '✕ Cancel' : '+ Add Field'}
          </button>
        </div>

        {/* Add Field Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">Add New Field</h2>
            <form onSubmit={handleCreateField} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Field Name</label>
                <input
                  type="text"
                  name="fieldName"
                  value={formData.fieldName}
                  onChange={handleFormChange}
                  placeholder="e.g., North Field"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Crop Type</label>
                <select
                  name="cropType"
                  value={formData.cropType}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                >
                  <option value="rice">Rice</option>
                  <option value="wheat">Wheat</option>
                  <option value="corn">Corn</option>
                  <option value="vegetables">Vegetables</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Soil Moisture (%)</label>
                <input
                  type="number"
                  name="soilMoisture"
                  value={formData.soilMoisture}
                  onChange={handleFormChange}
                  min="0"
                  max="100"
                  placeholder="0-100"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Temperature (°C)</label>
                <input
                  type="number"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleFormChange}
                  placeholder="25"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Humidity (%)</label>
                <input
                  type="number"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleFormChange}
                  min="0"
                  max="100"
                  placeholder="0-100"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold mt-auto"
              >
                Create Field
              </button>
            </form>
          </div>
        )}

        {/* Main content */}
        {!loading && monitoringData.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Fields list */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-lg font-bold mb-4">My Fields</h3>
              <div className="space-y-2">
                {monitoringData.map((field) => (
                  <button
                    key={field._id}
                    onClick={() => setSelectedField(field)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedField?._id === field._id
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <p className="font-semibold">{field.fieldName}</p>
                    <p className="text-sm">{field.cropType}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Field details */}
            {selectedField && (
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold mb-6">{selectedField.fieldName}</h2>

                  {/* Health Score */}
                  <div className={`rounded-lg p-6 mb-6 ${getHealthBgColor(75)}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Overall Health</p>
                        <p className={`text-4xl font-bold ${getHealthColor(75)}`}>75%</p>
                      </div>
                      <div className="text-5xl">💚</div>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Soil Moisture</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {selectedField.soilMoisture || '--'}%
                      </p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Temperature</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {selectedField.temperature || '--'}°C
                      </p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Humidity</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {selectedField.humidity || '--'}%
                      </p>
                    </div>
                  </div>

                  {/* Alerts */}
                  {selectedField.alerts?.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold mb-3">⚠️ Alerts</h3>
                      <div className="space-y-2">
                        {selectedField.alerts.map((alert, idx) => (
                          <div
                            key={idx}
                            className={`p-3 rounded-lg ${
                              alert.level === 'high'
                                ? 'bg-red-100 text-red-800'
                                : alert.level === 'medium'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {alert.type}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommendations */}
                  {selectedField.recommendations?.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-3">💡 Recommendations</h3>
                      <div className="space-y-2">
                        {selectedField.recommendations.map((rec, idx) => (
                          <div
                            key={idx}
                            className="bg-green-50 p-3 rounded-lg text-green-800 text-sm"
                          >
                            {rec.type}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">No monitoring records yet.</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
            >
              Create Your First Field
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantMonitoring;
