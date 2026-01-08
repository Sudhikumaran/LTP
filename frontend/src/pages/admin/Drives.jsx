import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/Card';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { Input, Select, TextArea } from '../../components/Form';
import { driveAPI } from '../../api';
import { Spinner } from '../../components/Spinner';
import { formatDate } from '../../utils/formatters';
import { DEPARTMENTS } from '../../utils/constants';
import toast from 'react-hot-toast';

export const AdminDrives = () => {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    package: '',
    location: '',
    description: '',
    logoUrl: '',
    eligibility: {
      minCgpa: 7.0,
      skills: '',
      departments: [],
      batches: [2024, 2025],
    },
    deadline: '',
  });

  useEffect(() => {
    fetchDrives();
  }, []);

  const fetchDrives = async () => {
    try {
      const response = await driveAPI.getAllDrives();
      setDrives(response.data.data);
    } catch (error) {
      toast.error('Failed to load drives');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.companyName ||
      !formData.jobRole ||
      !formData.package ||
      !formData.location ||
      !formData.description ||
      !formData.deadline ||
      formData.eligibility.departments.length === 0
    ) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      const payload = {
        ...formData,
        eligibility: {
          ...formData.eligibility,
          skills: formData.eligibility.skills
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s),
        },
      };

      await driveAPI.createDrive(payload);
      toast.success('Drive created successfully!');
      setShowModal(false);
      fetchDrives();
      setFormData({
        companyName: '',
        jobRole: '',
        package: '',
        location: '',
        description: '',
        logoUrl: '',
        eligibility: {
          minCgpa: 7.0,
          skills: '',
          departments: [],
          batches: [2024, 2025],
        },
        deadline: '',
      });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create drive';
      toast.error(message);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Placement Drives</h1>
          <p className="mt-2 text-gray-600">Create and manage placement drives.</p>
        </div>
        <Button onClick={() => setShowModal(true)}>Create Drive</Button>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <Spinner />
        </div>
      ) : drives.length === 0 ? (
        <Card>
          <CardContent>
            <p className="text-center text-gray-600">No drives created yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {drives.map((drive) => (
            <Card key={drive._id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{drive.companyName}</h3>
                  <p className="text-gray-700">{drive.jobRole}</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>Package: {drive.package}</span>
                    <span>Location: {drive.location}</span>
                    <span>Applicants: {drive.applicantsCount}</span>
                    <span>Deadline: {formatDate(drive.deadline)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`/admin/drives/${drive._id}/applicants`}
                    className="btn-secondary btn-sm"
                  >
                    View Applicants
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Drive">
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input
              label="Company Name"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              required
            />

            <Input
              label="Job Role"
              value={formData.jobRole}
              onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
              required
            />

            <Input
              label="Package"
              value={formData.package}
              onChange={(e) => setFormData({ ...formData, package: e.target.value })}
              required
            />

            <Input
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              required
            />

            <TextArea
              label="Job Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />

            <Input
              label="Logo URL"
              type="url"
              value={formData.logoUrl}
              onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
            />

            <Input
              label="Application Deadline"
              type="datetime-local"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              required
            />

            <Input
              label="Minimum CGPA"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.eligibility.minCgpa}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  eligibility: { ...formData.eligibility, minCgpa: parseFloat(e.target.value) },
                })
              }
              required
            />

            <Input
              label="Required Skills (comma-separated)"
              value={formData.eligibility.skills}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  eligibility: { ...formData.eligibility, skills: e.target.value },
                })
              }
            />

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Eligible Departments
              </label>
              <div className="space-y-2 rounded-lg bg-gray-50 p-3">
                {DEPARTMENTS.map((dept) => (
                  <label key={dept} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.eligibility.departments.includes(dept)}
                      onChange={(e) => {
                        const departments = formData.eligibility.departments;
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            eligibility: { ...formData.eligibility, departments: [...departments, dept] },
                          });
                        } else {
                          setFormData({
                            ...formData,
                            eligibility: {
                              ...formData.eligibility,
                              departments: departments.filter((d) => d !== dept),
                            },
                          });
                        }
                      }}
                      className="mr-2"
                    />
                    <span className="text-gray-700">{dept}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button type="submit">Create Drive</Button>
            </div>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};
