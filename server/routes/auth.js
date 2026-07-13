import { Router } from 'express';
import { comparePassword, hashPassword, validateEmail, validatePassword } from '../utils/authValidation.js';

const router = Router();

const users = [
  {
    id: 1,
    email: 'admin@example.com',
    password: '$2b$12$6Y8gK5Hx5XA4L7S7A5MJ7e2D9w6hYwLbqq2d3RuX0x9A1iQszs8Qa',
    role: 'admin',
  },
];

const buildAuthResponse = (user) => ({
  token: `mock-${user.id}-${user.role}`,
  user: { id: user.id, email: user.email, role: user.role },
});

router.post('/register', async (req, res) => {
  const { email, password } = req.body || {};

  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  if (!validatePassword(password)) {
    return res.status(400).json({ message: 'Password must start with an uppercase letter and meet all strength requirements.' });
  }

  const existingUser = users.find((user) => user.email.toLowerCase() === String(email).trim().toLowerCase());
  if (existingUser) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const hashedPassword = await hashPassword(password);
  const newUser = { id: users.length + 1, email: String(email).trim(), password: hashedPassword, role: 'user' };
  users.push(newUser);

  return res.status(201).json(buildAuthResponse(newUser));
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};

  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  if (!validatePassword(password)) {
    return res.status(400).json({ message: 'Password must start with an uppercase letter and meet all strength requirements.' });
  }

  const user = users.find((entry) => entry.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  return res.json(buildAuthResponse(user));
});

router.post('/forgot-password', async (req, res) => {
  const { email } = req.body || {};
  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  const user = users.find((entry) => entry.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!user) {
    return res.status(404).json({ message: 'No account found for this email.' });
  }

  return res.json({ message: 'If the email is registered, you will receive reset instructions shortly.' });
});

router.get('/me', (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const userId = Number(token.split('-')[1]);
  const user = users.find((entry) => entry.id === userId);
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  return res.json({ user: { id: user.id, email: user.email, role: user.role } });
});

export default router;
