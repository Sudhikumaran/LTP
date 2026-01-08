import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/Card';
import { analyticsAPI } from '../../api';
import { Spinner } from '../../components/Spinner';

export const AdminAnalytics = () => {
  const [summary, setSummary] = useState(null);
  const [deptStats, setDeptStats] = useState([]);
  const [driveStats, setDriveStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [summaryRes, deptRes, driveRes] = await Promise.all([
        analyticsAPI.getSummary(),
        analyticsAPI.getDepartmentStats(),
        analyticsAPI.getDriveStats(),
      ]);

      setSummary(summaryRes.data.data);
      setDeptStats(deptRes.data.data);
      setDriveStats(driveRes.data.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center">
          <Spinner />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="mt-2 text-gray-600">Placement statistics and insights.</p>
      </div>

      {summary && (
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-600">{summary.totalDrives}</p>
                <p className="mt-2 text-gray-600">Total Drives</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{summary.openDrives}</p>
                <p className="mt-2 text-gray-600">Active Drives</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{summary.totalApplications}</p>
                <p className="mt-2 text-gray-600">Total Applications</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">{summary.selectionRatio}</p>
                <p className="mt-2 text-gray-600">Selection Ratio</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Applications by Status</CardTitle>
          </CardHeader>
          <CardContent>
            {summary && (
              <div className="space-y-3">
                {Object.entries(summary.applicationsByStatus).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="capitalize text-gray-600">{status}</span>
                    <span className="font-semibold text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Drives by Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {driveStats.slice(0, 5).map((drive) => (
                <div key={drive._id} className="flex items-center justify-between border-b pb-2 last:border-b-0">
                  <span className="text-gray-700">{drive.companyName}</span>
                  <span className="font-semibold text-gray-900">{drive.totalApplications}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};
