import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const preferredPort = Number(process.env.PORT) || 5001;
const PORT = preferredPort;

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

let items = [
  { _id: '1', name: 'Laptop', category: 'Electronics', quantity: 10, price: 999.99 },
  { _id: '2', name: 'Keyboard', category: 'Accessories', quantity: 25, price: 49.99 }
];

app.get('/api/items', (_req, res) => res.json(items));

app.post('/api/items', (req, res) => {
  const item = { _id: String(Date.now()), ...req.body, quantity: Number(req.body.quantity), price: Number(req.body.price) };
  items.push(item);
  res.status(201).json(item);
});

app.put('/api/items/:id', (req, res) => {
  const { id } = req.params;
  items = items.map((item) => (item._id === id ? { ...item, ...req.body, quantity: Number(req.body.quantity), price: Number(req.body.price) } : item));
  res.json(items.find((item) => item._id === id));
});

app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params;
  items = items.filter((item) => item._id !== id);
  res.status(204).send();
});

app.get('/', (_req, res) => res.send('Inventory API is running'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
}).on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    const fallbackPort = PORT + 1;
    console.warn(`Port ${PORT} is busy, trying ${fallbackPort}`);
    app.listen(fallbackPort, () => {
      console.log(`Server listening on port ${fallbackPort}`);
    });
  } else {
    throw error;
  }
});

