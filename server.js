import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('json spaces', 2);
app.use(express.json());

app.use('/api/users', userRoutes);

// "Welcome to API"
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to API'
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Express API',
    endpoints: {
      api: 'GET /api',
      users: 'GET /api/users'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});