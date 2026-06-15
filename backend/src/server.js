import express from 'express';
import tasksRoute from './routes/tasksRouters.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

// 2. Sử dụng cors cấu hình sẵn (thay thế hoàn toàn đoạn app.use cũ)
// Cấu hình này mở cho tất cả các bên, tự động xử lý request OPTIONS (204) cho bạn
app.use(cors({
    origin: '*', // Hoặc đổi thành 'http://localhost:5173' để bảo mật hơn
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use("/api/tasks", tasksRoute);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});


