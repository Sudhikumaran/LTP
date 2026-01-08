import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { driveAPI, applicationAPI } from '../../api';
import { formatDate, getDeadlineStatus } from '../../utils/formatters';
import toast from 'react-hot-toast';

export const DriveDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [drive, setDrive] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    fetchDrive();
    checkApplicationStatus();
  }, [id]);

  const fetchDrive = async () => {
    try {
      const response = await driveAPI.getDriveById(id);
      setDrive(response.data.data);
    } catch (error) {
      toast.error('Failed to load drive details');
    } finally {
      setLoading(false);
    }
  };

  const checkApplicationStatus = async () => {
    try {
      const response = await applicationAPI.getMyApplications();
      const applied = response.data.data.some((app) => app.drive._id === id);
      setHasApplied(applied);
    } catch (error) {
      console.error('Failed to check application status:', error);
    }
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      await applicationAPI.applyToDrive(id);
      toast.success('Application submitted successfully!');
      setHasApplied(true);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to apply';
      toast.error(message);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  if (!drive) {
    return (
      <DashboardLayout>
        <p>Drive not found</p>
      </DashboardLayout>
    );
  }

  const deadlineStatus = getDeadlineStatus(drive.deadline);

  return (
    <DashboardLayout>
      <button onClick={() => navigate(-1)} className="mb-4 text-primary-600 hover:text-primary-700">
        ← Back
      </button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{drive.companyName}</CardTitle>
              <p className="mt-1 text-xl text-gray-700">{drive.jobRole}</p>
            </div>
            {drive.logoUrl && (
              <img src={drive.logoUrl} alt={drive.companyName} className="h-16 w-16 object-contain" />
            )}
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-semibold text-gray-900">Package</h4>
                <p className="text-gray-700">{drive.package}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Location</h4>
                <p className="text-gray-700">{drive.location}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Application Deadline</h4>
                <p className={`font-medium ${deadlineStatus.color}`}>
                  {formatDate(drive.deadline)}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Status</h4>
                <Badge variant={drive.status === 'open' ? 'success' : 'default'}>
                  {drive.status}
                </Badge>
              </div>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-gray-900">Job Description</h4>
              <p className="whitespace-pre-wrap text-gray-700">{drive.description}</p>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-gray-900">Eligibility Criteria</h4>
              <div className="space-y-2 rounded-lg bg-gray-50 p-4">
                <p>
                  <span className="font-medium">Minimum CGPA:</span> {drive.eligibility.minCgpa}
                </p>
                <p>
                  <span className="font-medium">Departments:</span>{' '}
                  {drive.eligibility.departments.join(', ')}
                </p>
                <p>
                  <span className="font-medium">Batches:</span>{' '}
                  {drive.eligibility.batches.join(', ')}
                </p>
                {drive.eligibility.skills.length > 0 && (
                  <p>
                    <span className="font-medium">Required Skills:</span>{' '}
                    {drive.eligibility.skills.join(', ')}
                  </p>
                )}
              </div>
            </div>

            {hasApplied ? (
              <div className="rounded-lg bg-green-50 p-4 text-green-800">
                You have already applied to this drive.
              </div>
            ) : drive.status === 'open' && deadlineStatus.status !== 'expired' ? (
              <Button onClick={handleApply} disabled={applying} className="w-full md:w-auto">
                {applying ? 'Submitting...' : 'Apply Now'}
              </Button>
            ) : (
              <div className="rounded-lg bg-red-50 p-4 text-red-800">
                This drive is no longer accepting applications.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};
