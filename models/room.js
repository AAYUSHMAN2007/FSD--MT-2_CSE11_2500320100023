
const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
    roomNumber: {
        type: Number,
        required: true,
        unique: true
    },

    roomType: {
        type: String,
        required: true
    },

    capacity: {
        type: Number,
        required: true
    },

    pricePerNight: {
        type: Number,
        required: true
    },

    amenities: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ["Available", "Booked", "Maintenance"],
        default: "Available"
    }

}, { timestamps: { createdAt: true, updatedAt: false } });

module.exports = mongoose.model("Room", roomSchema);

