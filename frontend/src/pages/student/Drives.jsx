import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { driveAPI } from '../../api';
import { Spinner } from '../../components/Spinner';
import { formatDate, getDeadlineStatus } from '../../utils/formatters';
import { EmptyState } from '../../components/EmptyState';
import { FiArrowRight, FiMapPin, FiDollarSign, FiCalendar, FiBriefcase } from 'react-icons/fi';

export const StudentDrives = () => {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDrives();
  }, []);

  const fetchDrives = async () => {
    try {
      const response = await driveAPI.getEligibleDrives();
      setDrives(response.data.data);
    } catch (error) {
      console.error('Failed to fetch drives:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-12">
        <h1 className="section-title">Placement Drives</h1>
        <p className="section-subtitle">
          Explore and apply to the best opportunities available for you
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : drives.length === 0 ? (
        <div className="flex justify-center py-8">
          <EmptyState
            icon="📭"
            title="No Eligible Drives"
            description="There are no placement drives matching your eligibility criteria at the moment. Check back soon!"
          />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {drives.map((drive) => {
            const deadlineStatus = getDeadlineStatus(drive.deadline);
            return (
              <Card key={drive._id} className="group hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-300">
                <div className="flex flex-col h-full">
                  {/* Logo and Company Info */}
                  <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
                    {drive.logoUrl ? (
                      <div className="flex-shrink-0">
                        <img
                          src={drive.logoUrl}
                          alt={drive.companyName}
                          className="h-14 w-14 rounded-lg object-contain bg-slate-100 p-2"
                        />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 h-14 w-14 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold">
                        {drive.companyName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                        {drive.companyName}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 truncate flex items-center gap-1">
                        <FiBriefcase size={14} />
                        {drive.jobRole}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 py-6 space-y-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <FiMapPin size={16} className="text-primary-600 flex-shrink-0" />
                      <span className="text-sm">{drive.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <FiDollarSign size={16} className="text-primary-600 flex-shrink-0" />
                      <span className="text-sm font-semibold">{drive.package}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar size={16} className={`flex-shrink-0 ${deadlineStatus.color}`} />
                      <span className={`text-sm font-medium ${deadlineStatus.color}`}>
                        {formatDate(drive.deadline)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-6 border-t border-slate-200">
                    <Link
                      to={`/student/drives/${drive._id}`}
                      className="flex-1"
                    >
                      <Button className="w-full" variant="secondary">
                        Details
                      </Button>
                    </Link>
                    <Link
                      to={`/student/drives/${drive._id}`}
                      className="flex-1"
                    >
                      <Button className="w-full">
                        Apply Now
                        <FiArrowRight size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
};
