const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    brand: {type: String, required: true},
    title: {type: String, required: true},
    image: {type: String, required: true},
    createAt: {
        type: Date,
        default: Date.now
    }
})

const Project = mongoose.model('Project', ProjectSchema)

module.exports = Project