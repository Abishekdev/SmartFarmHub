import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [dashResponse, statsResponse] = await Promise.all([
        adminService.getDashboard(),
        adminService.getSystemStats(),
      ]);
      setDashboardData(dashResponse.data);
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600">Access Denied</h1>
          <p className="text-gray-600 mt-2">You do not have permission to access the admin panel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">🛠️ Admin Dashboard</h1>
          <p className="text-gray-600">Manage SmartfarmHub platform</p>
        </div>

        {loading ? (
          <div className="text-center text-gray-600">Loading dashboard...</div>
        ) : dashboardData ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Users */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Users</p>
                    <p className="text-3xl font-bold text-blue-600">{dashboardData.users?.total || 0}</p>
                  </div>
                  <div className="text-4xl">👥</div>
                </div>
                <div className="mt-4 space-y-1 text-sm text-gray-600">
                  <p>Farmers: {dashboardData.users?.farmers}</p>
                  <p>Buyers: {dashboardData.users?.buyers}</p>
                  <p>Workers: {dashboardData.users?.workers}</p>
                </div>
              </div>

              {/* Products */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Products</p>
                    <p className="text-3xl font-bold text-green-600">{dashboardData.products?.total || 0}</p>
                  </div>
                  <div className="text-4xl">🛒</div>
                </div>
                <div className="mt-4 space-y-1 text-sm text-gray-600">
                  <p>Active: {dashboardData.products?.active}</p>
                  <p>Sold: {dashboardData.products?.sold}</p>
                </div>
              </div>

              {/* Equipment */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Equipment</p>
                    <p className="text-3xl font-bold text-purple-600">{dashboardData.equipment?.total || 0}</p>
                  </div>
                  <div className="text-4xl">🚜</div>
                </div>
                <div className="mt-4 space-y-1 text-sm text-gray-600">
                  <p>Active: {dashboardData.equipment?.active}</p>
                </div>
              </div>

              {/* Jobs */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Jobs</p>
                    <p className="text-3xl font-bold text-orange-600">{dashboardData.jobs?.total || 0}</p>
                  </div>
                  <div className="text-4xl">👨‍💼</div>
                </div>
                <div className="mt-4 space-y-1 text-sm text-gray-600">
                  <p>Open: {dashboardData.jobs?.open}</p>
                  <p>Completed: {dashboardData.jobs?.completed}</p>
                </div>
              </div>
            </div>

            {/* Charts/Analytics */}
            {stats && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Users by Role */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold mb-4">Users by Role</h2>
                  <div className="space-y-3">
                    {stats.usersByRole?.map((item) => (
                      <div key={item._id} className="flex items-center justify-between">
                        <span className="capitalize font-semibold">{item._id}</span>
                        <div className="flex items-center gap-2">
                          <div
                            className="h-6 bg-blue-500 rounded"
                            style={{ width: Math.max(item.count * 5, 20) }}
                          ></div>
                          <span>{item.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Jobs by Status */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold mb-4">Jobs by Status</h2>
                  <div className="space-y-3">
                    {stats.jobsByStatus?.map((item) => (
                      <div key={item._id} className="flex items-center justify-between">
                        <span className="capitalize font-semibold">{item._id}</span>
                        <div className="flex items-center gap-2">
                          <div
                            className="h-6 bg-green-500 rounded"
                            style={{ width: Math.max(item.count * 3, 20) }}
                          ></div>
                          <span>{item.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Equipment by Type */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold mb-4">Equipment by Type</h2>
                  <div className="space-y-3">
                    {stats.equipmentByType?.map((item) => (
                      <div key={item._id} className="flex items-center justify-between">
                        <span className="capitalize font-semibold">{item._id}</span>
                        <span className="font-bold">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Average Ratings */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold mb-4">Platform Ratings</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-600 mb-1">Average Product Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-yellow-500 h-3 rounded-full"
                            style={{ width: `${(stats.productAverageRating / 5) * 100}%` }}
                          ></div>
                        </div>
                        <span className="font-bold">⭐ {stats.productAverageRating?.toFixed(1)}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Average Equipment Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-yellow-500 h-3 rounded-full"
                            style={{ width: `${(stats.equipmentAverageRating / 5) * 100}%` }}
                          ></div>
                        </div>
                        <span className="font-bold">⭐ {stats.equipmentAverageRating?.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-red-600">Error loading dashboard</div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
