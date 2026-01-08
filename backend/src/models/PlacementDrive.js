import mongoose from 'mongoose';

const placementDriveSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    logoUrl: {
      type: String,
      default: null,
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
    },
    package: {
      type: String,
      required: [true, 'Package details are required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    eligibility: {
      minCgpa: {
        type: Number,
        required: [true, 'Minimum CGPA is required'],
        min: [0, 'CGPA must be between 0 and 10'],
        max: [10, 'CGPA must be between 0 and 10'],
      },
      skills: {
        type: [String],
        default: [],
      },
      departments: {
        type: [String],
        required: [true, 'At least one department is required'],
        validate: {
          validator: (v) => v.length > 0,
          message: 'At least one department must be specified',
        },
      },
      batches: {
        type: [Number],
        required: [true, 'At least one batch is required'],
        validate: {
          validator: (v) => v.length > 0,
          message: 'At least one batch must be specified',
        },
      },
    },
    deadline: {
      type: Date,
      required: [true, 'Application deadline is required'],
    },
    status: {
      type: String,
      enum: ['open', 'closed'],
      default: 'open',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    applicantsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
placementDriveSchema.index({ status: 1, deadline: 1 });
placementDriveSchema.index({ 'eligibility.departments': 1 });
placementDriveSchema.index({ 'eligibility.batches': 1 });
placementDriveSchema.index({ 'eligibility.minCgpa': 1 });
placementDriveSchema.index({ createdAt: -1 });

// Virtual for checking if drive is expired
placementDriveSchema.virtual('isExpired').get(function () {
  return new Date() > this.deadline;
});

// Automatically close expired drives
placementDriveSchema.pre('save', function (next) {
  if (this.isExpired && this.status === 'open') {
    this.status = 'closed';
  }
  next();
});

export const PlacementDrive = mongoose.model('PlacementDrive', placementDriveSchema);
