require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

const coursesRouter = require('./routes/courses-route');
const usersRouter = require('./routes/users.route');
const httpStatusText = require('./utils/httpStatusText');

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(
    path.join(__dirname, 'uploads')
));

// Health Check
app.get('/', (req, res) => {
    res.status(200).json({
        status: httpStatusText.SUCCESS,
        message: 'Node.js Course API is running'
    });
});

// Routes
app.use('/api/courses', coursesRouter.router);
app.use('/api/users', usersRouter.router);

// Not Found Handler
app.all('/{*splat}', (req, res) => {
    return res.status(404).json({
        status: httpStatusText.ERROR,
        message: 'This route not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    res.status(err.statusCode || 500).json({
        status: httpStatusText.ERROR,
        message: err.message || 'Internal Server Error'
    });
});

// Start Server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log('MongoDB Connected');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
};

startServer();