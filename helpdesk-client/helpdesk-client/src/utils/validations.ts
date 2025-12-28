/**
 * Validation utilities for form fields
 */

export interface ValidationResult {
  isValid: boolean;
  error: string;
}

/**
 * Validates a name field
 * @param name - The name to validate
 * @returns Validation result with error message if invalid
 */
export const validateName = (name: string): string => {
  if (!name.trim()) {
    return 'Name is required';
  }
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters';
  }
  if (name.trim().length > 50) {
    return 'Name must be less than 50 characters';
  }
  if (!/^[a-zA-Z\s]+$/.test(name)) {
    return 'Name must contain only letters and spaces';
  }
  return '';
};

/**
 * Validates an email field
 * @param email - The email to validate
 * @returns Validation result with error message if invalid
 */
export const validateEmail = (email: string): string => {
  if (!email.trim()) {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  if (email.length > 100) {
    return 'Email must be less than 100 characters';
  }
  return '';
};

/**
 * Validates a password field
 * @param password - The password to validate
 * @param options - Validation options (min length, require special chars, etc.)
 * @returns Validation result with error message if invalid
 */
export const validatePassword = (
  password: string,
  options?: {
    minLength?: number;
    maxLength?: number;
    requireSpecialChar?: boolean;
    requireNumber?: boolean;
    requireUppercase?: boolean;
  }
): string => {
  const {
    minLength = 6,
    maxLength = 100,
    requireSpecialChar = false,
    requireNumber = false,
    requireUppercase = false,
  } = options || {};

  if (!password) {
    return 'Password is required';
  }
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }
  if (password.length > maxLength) {
    return `Password must be less than ${maxLength} characters`;
  }
  if (requireSpecialChar && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return 'Password must contain at least one special character';
  }
  if (requireNumber && !/\d/.test(password)) {
    return 'Password must contain at least one number';
  }
  if (requireUppercase && !/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  return '';
};

/**
 * Validates a confirm password field against the original password
 * @param password - The original password
 * @param confirmPassword - The confirmation password
 * @returns Validation result with error message if invalid
 */
export const validateConfirmPassword = (
  password: string,
  confirmPassword: string
): string => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return '';
};

/**
 * Validates a required field
 * @param value - The value to validate
 * @param fieldName - The name of the field (for error message)
 * @returns Validation result with error message if invalid
 */
export const validateRequired = (value: string, fieldName: string = 'This field'): string => {
  if (!value || !value.trim()) {
    return `${fieldName} is required`;
  }
  return '';
};

/**
 * Validates a text field with length constraints
 * @param value - The value to validate
 * @param minLength - Minimum length
 * @param maxLength - Maximum length
 * @param fieldName - The name of the field (for error message)
 * @returns Validation result with error message if invalid
 */
export const validateLength = (
  value: string,
  minLength: number,
  maxLength: number,
  fieldName: string = 'This field'
): string => {
  if (value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }
  if (value.length > maxLength) {
    return `${fieldName} must be less than ${maxLength} characters`;
  }
  return '';
};

/**
 * Helper function to check if form has any validation errors
 * @param errors - Object containing validation errors
 * @returns true if there are any errors
 */
export const hasValidationErrors = (errors: Record<string, string>): boolean => {
  return Object.values(errors).some(error => error !== '');
};

/**
 * Helper function to validate all fields in a form
 * @param fields - Object containing field values
 * @param validators - Object containing validator functions for each field
 * @returns Object containing validation errors
 */
export const validateForm = <T extends Record<string, any>>(
  fields: T,
  validators: Partial<Record<keyof T, (value: any) => string>>
): Record<keyof T, string> => {
  const errors = {} as Record<keyof T, string>;
  
  for (const key in validators) {
    const validator = validators[key];
    if (validator) {
      errors[key] = validator(fields[key]);
    }
  }
  
  return errors;
};

