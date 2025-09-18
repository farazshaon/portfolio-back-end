const mongoose = require('mongoose');

const ServicesSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: String,
    image: {type: String, required: true},
    createAt: {
        type: Date,
        default: Date.now
    }
})

const Service = mongoose.model('Service', ServicesSchema)

module.exports = Service