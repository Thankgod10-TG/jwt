const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
      email: {
        type: String,
        required: true,
        unique: true
    }, 
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"],
        select: true  // ✅ Make sure this is true or not set to false
    }
}, {timestamps: true})

module.exports = mongoose.model("User", userSchema)