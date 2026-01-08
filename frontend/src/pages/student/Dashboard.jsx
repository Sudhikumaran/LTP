import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { driveAPI } from '../../api';
import { formatRelativeTime } from '../../utils/formatters';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBriefcase, FiCheckCircle } from 'react-icons/fi';

export const StudentDashboard = () => {
  const [eligibleDrives, setEligibleDrives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEligibleDrives();
  }, []);

  const fetchEligibleDrives = async () => {
    try {
      const response = await driveAPI.getEligibleDrives();
      setEligibleDrives(response.data.data.slice(0, 6)); // Show latest 6
    } catch (error) {
      console.error('Failed to fetch eligible drives:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="mb-12">
        <h1 className="section-title">Welcome Back!</h1>
        <p className="section-subtitle">
          Explore the latest placement opportunities available for you
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-12">
        <Card className="text-center">
          <div className="flex items-center justify-center h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200">
            <FiBriefcase className="text-primary-600" size={24} />
          </div>
          <p className="text-sm text-slate-600 mb-1">Active Drives</p>
          <p className="text-3xl font-bold text-slate-900">{eligibleDrives.length}</p>
        </Card>

        <Card className="text-center">
          <div className="flex items-center justify-center h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200">
            <FiCheckCircle className="text-emerald-600" size={24} />
          </div>
          <p className="text-sm text-slate-600 mb-1">Profile</p>
          <p className="text-3xl font-bold text-slate-900">Complete</p>
        </Card>

        <Card className="text-center">
          <div className="flex items-center justify-center h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200">
            <svg className="text-blue-600" size={24} fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <p className="text-sm text-slate-600 mb-1">Applications</p>
          <p className="text-3xl font-bold text-slate-900">0</p>
        </Card>

        <Card className="text-center">
          <div className="flex items-center justify-center h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200">
            <svg className="text-amber-600" size={24} fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
          </div>
          <p className="text-sm text-slate-600 mb-1">Deadline</p>
          <p className="text-3xl font-bold text-slate-900">Soon</p>
        </Card>
      </div>

      {/* Eligible Drives Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Eligible Placement Drives</h2>
            <p className="mt-1 text-slate-600">Start applying to companies</p>
          </div>
          <Link to="/student/drives">
            <Button variant="secondary" icon={FiArrowRight}>
              View All
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-slate-200 mb-4">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary-500 border-t-transparent"></div>
            </div>
            <p className="text-slate-600">Loading drives...</p>
          </div>
        ) : eligibleDrives.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">No eligible drives available at the moment.</p>
              <p className="text-slate-500 mt-2">Check back soon for new opportunities!</p>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {eligibleDrives.map((drive) => (
              <Card key={drive._id} className="group hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
                  {drive.logoUrl ? (
                    <img
                      src={drive.logoUrl}
                      alt={drive.companyName}
                      className="h-12 w-12 rounded-lg object-contain bg-slate-100 p-2 flex-shrink-0"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                      {drive.companyName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-primary-600 transition-colors truncate">
                      {drive.companyName}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">{drive.jobRole}</p>
                    <p className="text-xs text-slate-500 mt-2">
                      Posted {formatRelativeTime(drive.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="pt-6">
                  <Link
                    to={`/student/drives/${drive._id}`}
                    className="inline-block w-full"
                  >
                    <Button className="w-full">
                      View & Apply
                      <FiArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
