import Joi from 'joi';

export const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    next();
  };
};

// Validation schemas
export const schemas = {
  register: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required',
    }),
    password: Joi.string().min(8).required().messages({
      'string.min': 'Password must be at least 8 characters',
      'any.required': 'Password is required',
    }),
    name: Joi.string().required().messages({
      'any.required': 'Name is required',
    }),
    department: Joi.string()
      .valid(
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Electrical',
        'Mechanical',
        'Civil',
        'Chemical',
        'Biotechnology',
        'Other'
      )
      .required(),
    batch: Joi.number().integer().min(2020).max(2030).required(),
    cgpa: Joi.number().min(0).max(10).required(),
    phone: Joi.string()
      .pattern(/^\+?[\d\s-()]+$/)
      .optional(),
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  updateProfile: Joi.object({
    name: Joi.string().optional(),
    department: Joi.string()
      .valid(
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Electrical',
        'Mechanical',
        'Civil',
        'Chemical',
        'Biotechnology',
        'Other'
      )
      .optional(),
    batch: Joi.number().integer().min(2020).max(2030).optional(),
    cgpa: Joi.number().min(0).max(10).optional(),
    skills: Joi.array().items(Joi.string()).optional(),
    phone: Joi.string()
      .pattern(/^\+?[\d\s-()]+$/)
      .optional(),
  }),

  createDrive: Joi.object({
    companyName: Joi.string().required(),
    logoUrl: Joi.string().uri().optional().allow(null, ''),
    jobRole: Joi.string().required(),
    package: Joi.string().required(),
    location: Joi.string().required(),
    description: Joi.string().required(),
    eligibility: Joi.object({
      minCgpa: Joi.number().min(0).max(10).required(),
      skills: Joi.array().items(Joi.string()).default([]),
      departments: Joi.array().items(Joi.string()).min(1).required(),
      batches: Joi.array().items(Joi.number().integer()).min(1).required(),
    }).required(),
    deadline: Joi.date().greater('now').required(),
  }),

  updateDrive: Joi.object({
    companyName: Joi.string().optional(),
    logoUrl: Joi.string().uri().optional().allow(null, ''),
    jobRole: Joi.string().optional(),
    package: Joi.string().optional(),
    location: Joi.string().optional(),
    description: Joi.string().optional(),
    eligibility: Joi.object({
      minCgpa: Joi.number().min(0).max(10).optional(),
      skills: Joi.array().items(Joi.string()).optional(),
      departments: Joi.array().items(Joi.string()).min(1).optional(),
      batches: Joi.array().items(Joi.number().integer()).min(1).optional(),
    }).optional(),
    deadline: Joi.date().greater('now').optional(),
    status: Joi.string().valid('open', 'closed').optional(),
  }),

  updateApplicationStatus: Joi.object({
    status: Joi.string()
      .valid('applied', 'shortlisted', 'interview', 'selected', 'rejected')
      .required(),
  }),

  applyToDrive: Joi.object({
    driveId: Joi.string()
      .regex(/^[0-9a-fA-F]{24}$/)
      .required()
      .messages({
        'string.pattern.base': 'Invalid drive ID format',
      }),
  }),
};
