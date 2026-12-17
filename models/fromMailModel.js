const mongoose = require('mongoose');

const fromMailSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    current_user:{
        type:String
    },
    current_user_email:{
        type:String
    }
}, {
    collection: 'cl_from_mail'
});

const FromMail = mongoose.model('FromMail', fromMailSchema);

module.exports = FromMail;