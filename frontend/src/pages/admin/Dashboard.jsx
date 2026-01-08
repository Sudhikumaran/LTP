import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/Card';
import { driveAPI, applicationAPI } from '../../api';
import { Spinner } from '../../components/Spinner';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await driveAPI.getAllDrives();
      const drivesResponse = await applicationAPI.getApplicationStats(
        response.data.data[0]?._id
      );

      const totalDrives = response.data.data.length;
      const openDrives = response.data.data.filter((d) => d.status === 'open').length;

      setStats({
        totalDrives,
        openDrives,
        closedDrives: totalDrives - openDrives,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage placement drives and applications.</p>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <Spinner />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary-600">{stats?.totalDrives || 0}</p>
                <p className="mt-2 text-gray-600">Total Drives</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-4xl font-bold text-green-600">{stats?.openDrives || 0}</p>
                <p className="mt-2 text-gray-600">Active Drives</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-4xl font-bold text-red-600">{stats?.closedDrives || 0}</p>
                <p className="mt-2 text-gray-600">Closed Drives</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="mt-8 grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a href="/admin/drives" className="btn-primary">
                Manage Drives
              </a>
              <a href="/admin/analytics" className="btn-secondary">
                View Analytics
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};
