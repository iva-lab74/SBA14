//make a schema and model with mongoose
const mongoose = require('mongoose');

//schema
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
    },
    githubId: {
        type: String,
    },
    

}, { timestamps: true });

//export it 
module.exports = mongoose.model('User', userSchema);
