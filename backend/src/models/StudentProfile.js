import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: [
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Electrical',
        'Mechanical',
        'Civil',
        'Chemical',
        'Biotechnology',
        'Other',
      ],
    },
    batch: {
      type: Number,
      required: [true, 'Batch year is required'],
      min: [2020, 'Batch year must be 2020 or later'],
      max: [2030, 'Invalid batch year'],
    },
    cgpa: {
      type: Number,
      required: [true, 'CGPA is required'],
      min: [0, 'CGPA must be between 0 and 10'],
      max: [10, 'CGPA must be between 0 and 10'],
    },
    skills: {
      type: [String],
      default: [],
    },
    resumeUrl: {
      type: String,
      default: null,
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[\d\s-()]+$/, 'Please provide a valid phone number'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient querying
studentProfileSchema.index({ department: 1, batch: 1 });
studentProfileSchema.index({ cgpa: 1 });
studentProfileSchema.index({ batch: 1 });
studentProfileSchema.index({ skills: 1 });

export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
