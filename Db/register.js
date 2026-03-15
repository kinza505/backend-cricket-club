const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, "Full name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true, 
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"]
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"]
    },
    age: {
        type: Number,
        min: [1, "Age must be positive"],
        max: [120, "Age is invalid"]
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other', '']
    }
}, { timestamps: true }); 

module.exports = mongoose.model('register', userSchema);
