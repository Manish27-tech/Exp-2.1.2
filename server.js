const express = require('express');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View engine
app.set('view engine', 'ejs');

// Routes
app.use('/', studentRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/studentDB')
    .then(() => {
        console.log('✅ Connected to MongoDB');
        app.listen(3000, () => {
            console.log('🚀 Server running on http://localhost:3000');
        });
    })
    .catch(err => console.log('❌ MongoDB error:', err));