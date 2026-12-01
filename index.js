require('dotenv').config();

const express = require('express');
// const multer = require('multer')
// const upload = multer({ dest: 'uploads/' })
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path')

const app = express();
const url = process.env.MONGO_URL;

const coursesRouter = require('./routes/courses-route');
const usersController = require('./routes/users.route');
const httpStatusText = require('./utils/httpStatusText')

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

mongoose.connect(url)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err.message));

app.use('/api/courses', coursesRouter.router);
app.use('/api/users', usersController.router);
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err)
    }

    res.status(err.statusCode || 500).json({
        status: 'error',
        message: err.message
    })
})
app.all('/{*splat}', (req, res) => {
    return res.status(404).json(
        {
            status: httpStatusText.ERROR,
            message: 'This route not found'
        }
    )
})

app.listen(process.env.PORT, () => {
    console.log('Omar');
});