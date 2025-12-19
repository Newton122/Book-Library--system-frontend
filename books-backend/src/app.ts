import express from 'express';
import { json } from 'body-parser';
import { setRoutes } from './routes/books';
import { connectToDatabase } from './db';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());

connectToDatabase()
  .then(() => {
    console.log('Database connected successfully');
    setRoutes(app);
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Database connection failed:', err);
  });