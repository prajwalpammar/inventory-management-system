import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail, validatePassword } from '../utils/authValidation.js';

test('accepts a valid email address', () => {
  assert.equal(validateEmail('user@example.com'), true);
});

test('rejects invalid email addresses', () => {
  assert.equal(validateEmail('not-an-email'), false);
});

test('accepts a password that satisfies all rules', () => {
  assert.equal(validatePassword('Example@123'), true);
});

test('rejects passwords missing uppercase first letter', () => {
  assert.equal(validatePassword('example@123'), false);
});

test('rejects passwords that fail strength requirements', () => {
  assert.equal(validatePassword('weakpass'), false);
});
