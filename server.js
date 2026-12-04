require('dotenv').config();

const bookmarkRoutes = require('./routes/bookmarks');
const express = require('express');
const connectDB = require('./config/db');
const passport = require('./config/passport');


//bring in app
const app = express();
app.use(express.json());


//passports
app.use(passport.initialize());

//router
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

app.use('/api/bookmarks', bookmarkRoutes);

//call DB
connectDB();

//test
app.get('/', (req, res) => res.send('API is running!'));

//port 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
