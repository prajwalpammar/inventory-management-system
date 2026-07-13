import bcrypt from 'bcrypt';

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (value) => {
  if (typeof value !== 'string') return false;
  return emailRegex.test(value.trim());
};

export const passwordRules = [
  {
    key: 'firstUpper',
    label: 'The first letter of the password must be uppercase.',
    validate: (value) => /^[A-Z]/.test(value),
  },
  {
    key: 'length',
    label: 'At least 8 characters.',
    validate: (value) => value.length >= 8,
  },
  {
    key: 'uppercase',
    label: 'At least one uppercase letter.',
    validate: (value) => /[A-Z]/.test(value),
  },
  {
    key: 'lowercase',
    label: 'At least one lowercase letter.',
    validate: (value) => /[a-z]/.test(value),
  },
  {
    key: 'number',
    label: 'At least one number.',
    validate: (value) => /\d/.test(value),
  },
  {
    key: 'special',
    label: 'At least one special character (@, #, $, %, &, !).',
    validate: (value) => /[@#$%&!]/.test(value),
  },
];

export const validatePassword = (value) => {
  if (typeof value !== 'string') return false;
  return passwordRules.every((rule) => rule.validate(value));
};

export const getPasswordValidationMessages = (value) =>
  passwordRules.map((rule) => ({ ...rule, valid: rule.validate(value) }));

export const hashPassword = async (value) => bcrypt.hash(value, 12);

export const comparePassword = async (value, hashedValue) => bcrypt.compare(value, hashedValue);
