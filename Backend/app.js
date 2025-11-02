import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import movieRoutes from './Routes/movieRoutes.js';
import authRoutes from './Routes/authRoutes.js';
import cookieParser from 'cookie-parser';

const app = express();

dotenv.config();

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use('/api/movie', movieRoutes);
app.use('/api/auth', authRoutes);
app.use(cookieParser())




mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log('connected to the db & Server is running on port', process.env.PORT);
    });
  })
   .catch(err => {  
      console.error('Database connection error:', err);
    }); 


