import { body, validationResult } from 'express-validator';

/**
 * Validation middleware to check for errors
 */
export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
}

/**
 * Common field validators
 */
export const validators = {
  email: body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),

  password: body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and number'),

  phone: body('phone')
    .matches(/^[+]?[0-9]{10,15}$/)
    .withMessage('Valid phone number is required'),

  name: body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),

  state: body('state')
    .trim()
    .notEmpty()
    .withMessage('State is required'),

  district: body('district')
    .trim()
    .notEmpty()
    .withMessage('District is required'),
};

/**
 * Farmer registration validation
 */
export const validateFarmerRegistration = [
  validators.name,
  validators.email,
  validators.phone,
  validators.password,
  validators.state,
  validators.district,
  body('village')
    .optional()
    .trim(),
  validate
];

/**
 * Student registration validation
 */
export const validateStudentRegistration = [
  validators.name,
  validators.email,
  validators.phone,
  validators.password,
  body('college_university')
    .trim()
    .notEmpty()
    .withMessage('College/University name is required'),
  body('course')
    .trim()
    .notEmpty()
    .withMessage('Course is required'),
  body('current_year')
    .trim()
    .notEmpty()
    .withMessage('Current year is required'),
  body('current_semester')
    .optional()
    .trim(),
  validators.state,
  validators.district,
  validate
];

/**
 * Expert registration validation
 */
export const validateExpertRegistration = [
  validators.name,
  validators.email,
  validators.phone,
  validators.password,
  body('qualification')
    .trim()
    .notEmpty()
    .withMessage('Qualification is required'),
  body('specialization')
    .trim()
    .notEmpty()
    .withMessage('Specialization is required'),
  body('experience_years')
    .isInt({ min: 0, max: 50 })
    .withMessage('Valid experience years required'),
  body('organization')
    .trim()
    .notEmpty()
    .withMessage('Organization/Institution is required'),
  body('working_district')
    .trim()
    .notEmpty()
    .withMessage('Working district is required'),
  body('supporting_documents')
    .optional()
    .isArray()
    .withMessage('Supporting documents must be an array'),
  validate
];

/**
 * Officer registration validation
 */
export const validateOfficerRegistration = [
  validators.name,
  body('email')
    .isEmail()
    .normalizeEmail()
    .custom((value) => {
      // Require official email domain
      const officialDomains = ['gov.in', 'nic.in', 'agriculture.gov.in'];
      const domain = value.split('@')[1];
      if (!officialDomains.some(d => domain.endsWith(d))) {
        throw new Error('Official government email required');
      }
      return true;
    })
    .withMessage('Official government email is required'),
  validators.phone,
  validators.password,
  body('department')
    .trim()
    .notEmpty()
    .withMessage('Department is required'),
  body('designation')
    .trim()
    .notEmpty()
    .withMessage('Designation is required'),
  body('employee_id')
    .trim()
    .notEmpty()
    .withMessage('Employee ID is required'),
  body('assigned_district')
    .trim()
    .notEmpty()
    .withMessage('Assigned district is required'),
  body('state')
    .trim()
    .notEmpty()
    .withMessage('State is required'),
  body('supporting_documents')
    .optional()
    .isArray()
    .withMessage('Supporting documents must be an array'),
  validate
];

/**
 * Login validation
 */
export const validateLogin = [
  validators.email,
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  validate
];

/**
 * Forgot password validation
 */
export const validateForgotPassword = [
  validators.email,
  validate
];

/**
 * Reset password validation
 */
export const validateResetPassword = [
  body('token')
    .notEmpty()
    .withMessage('Reset token is required'),
  validators.password,
  validate
];
