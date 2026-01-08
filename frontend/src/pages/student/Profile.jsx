import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input, Select, TextArea } from '../../components/Form';
import { profileAPI } from '../../api';
import { DEPARTMENTS } from '../../utils/constants';
import toast from 'react-hot-toast';

export const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    batch: '',
    cgpa: '',
    phone: '',
    skills: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await profileAPI.getProfile();
      const { name, department, batch, cgpa, phone, skills, resumeUrl } = response.data.data;
      setProfile({ ...response.data.data });
      setFormData({
        name,
        department,
        batch: batch.toString(),
        cgpa: cgpa.toString(),
        phone: phone || '',
        skills: skills.join(', '),
      });
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await profileAPI.updateProfile({
        name: formData.name,
        department: formData.department,
        batch: parseInt(formData.batch),
        cgpa: parseFloat(formData.cgpa),
        phone: formData.phone,
        skills: formData.skills
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
      });
      toast.success('Profile updated successfully');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formDataToSend = new FormData();
    formDataToSend.append('resume', file);

    try {
      await profileAPI.uploadResume(formDataToSend);
      toast.success('Resume uploaded successfully');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to upload resume');
    }
  };

  const handleDeleteResume = async () => {
    if (window.confirm('Are you sure you want to delete your resume?')) {
      try {
        await profileAPI.deleteResume();
        toast.success('Resume deleted');
        fetchProfile();
      } catch (error) {
        toast.error('Failed to delete resume');
      }
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-2 text-gray-600">Manage your profile and resume.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />

                  <Select
                    label="Department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    options={DEPARTMENTS.map((dept) => ({ value: dept, label: dept }))}
                    required
                  />

                  <div className="grid gap-4 md:grid-cols-2">
                    <Input
                      label="Batch Year"
                      type="number"
                      value={formData.batch}
                      onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                      required
                    />

                    <Input
                      label="CGPA"
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      value={formData.cgpa}
                      onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                      required
                    />
                  </div>

                  <Input
                    label="Phone Number"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />

                  <TextArea
                    label="Skills (comma-separated)"
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  />

                  <Button type="submit" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Resume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {profile?.resumeUrl ? (
                  <>
                    <div className="rounded-lg bg-green-50 p-3 text-center">
                      <p className="text-sm font-medium text-green-800">Resume Uploaded</p>
                      <a
                        href={`/${profile.resumeUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-green-600 hover:text-green-700"
                      >
                        View Resume
                      </a>
                    </div>
                    <button
                      onClick={handleDeleteResume}
                      className="btn-danger w-full"
                    >
                      Delete Resume
                    </button>
                  </>
                ) : (
                  <p className="text-sm text-gray-600">No resume uploaded yet</p>
                )}

                <div>
                  <label className="block">
                    <span className="btn-secondary w-full cursor-pointer text-center">
                      Upload Resume
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};
