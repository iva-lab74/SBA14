require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/users');

//bring in app
const app = express();
app.use(express.json());

//router
app.use('/api/users', userRoutes);

//call DB
connectDB();

//test
app.get('/', (req, res) => res.send('API is running!'));

//port 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
