const mongoose = require('mongoose');
const { Schema } = mongoose;

//schema for bookmark
const bookmarkSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    url: {
        type: String,
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

}, { timestamps: true });

//export
module.exports = mongoose.model('Bookmark', bookmarkSchema);
