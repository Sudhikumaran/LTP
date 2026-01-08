import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/Card';
import { applicationAPI, driveAPI } from '../../api';
import { Spinner } from '../../components/Spinner';
import { formatDate } from '../../utils/formatters';
import { StatusBadge } from '../../components/Badge';
import toast from 'react-hot-toast';

export const StudentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await applicationAPI.getMyApplications();
      setApplications(response.data.data);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        await applicationAPI.withdrawApplication(applicationId);
        toast.success('Application withdrawn');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to withdraw application');
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
        <p className="mt-2 text-gray-600">Track your placement application status.</p>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <Spinner />
        </div>
      ) : applications.length === 0 ? (
        <Card>
          <CardContent>
            <p className="text-center text-gray-600">
              You haven't applied to any drives yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <Card key={app._id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {app.drive?.companyName}
                  </h3>
                  <p className="text-gray-700">{app.drive?.jobRole}</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>Package: {app.drive?.package}</span>
                    <span>Applied: {formatDate(app.appliedAt)}</span>
                  </div>
                  <div className="mt-3">
                    <StatusBadge status={app.status} />
                  </div>
                </div>
                {app.status === 'applied' && (
                  <button
                    onClick={() => handleWithdraw(app._id)}
                    className="btn-danger btn-sm"
                  >
                    Withdraw
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
