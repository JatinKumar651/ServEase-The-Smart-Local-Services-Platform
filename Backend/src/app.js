
import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 3001;
import authRoute from './routes/UserRoutes.js';
import serviceRoute from './routes/serviceRoutes.js';
import bookingRoute from './routes/bookingRoutes.js';
import aiRoute from './routes/aiRoutes.js';
import cookieParser from 'cookie-parser';

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/api/services", serviceRoute);
app.use("/api/bookings", bookingRoute);
app.use("/api/ai", aiRoute);

app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    await connectDB();
});
