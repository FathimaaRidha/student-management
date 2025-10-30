import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/database.js'; // Ensure database.js exists in the config folder
import studentRoutes from './routes/studentRoutes.js'; // Ensure studentRoutes.js exists in the routes folder

dotenv.config(); // Load environment variables from .env file
connectDB(); // Connect to MongoDB

const app = express();
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse incoming JSON requests

app.use("/api/students", studentRoutes); // Add student routes

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app; // Export the app (optional)
