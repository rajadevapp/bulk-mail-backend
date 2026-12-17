const mongoose = require('mongoose');

const bulkMailSchema = new mongoose.Schema({
    from_mail: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    subject: {
        type: String,
    },
    body: {
        type: String
    },
    date:{
        type:Date
    },
    current_user:{
        type:String
    },
    current_user_email:{
        type:String
    }
}, {
    collection: 'cl_bulk_mail'
});

const BulkMail = mongoose.model('BulkMail', bulkMailSchema);

module.exports = BulkMail;