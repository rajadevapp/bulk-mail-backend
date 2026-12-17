require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// MongoDB connection
connectDB();

const app = express();
const port = 3000
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', require('./routes/route'));

const PORT = process.env.PORT || 6000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});