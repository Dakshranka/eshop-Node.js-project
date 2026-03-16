const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    firstname: {
        type: String,
        required: [true, 'First name is required'],
        trim: true,
    },
    lastname: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'Email must be unique'],
        trim: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'Please use a valid email address'],
    },
    mobile:{
        type: String,
        required: [true, 'Mobile number is required'],
        unique: [true, 'Mobile number must be unique'],
        trim: true,
        match: [/^\d{10}$/, 'Please use a valid 10-digit mobile number'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long'],
        select: false, // Do not return password by default
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
}, {timestamps: true});

module.exports = mongoose.model('User', userSchema);
