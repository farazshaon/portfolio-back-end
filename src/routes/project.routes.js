const express = require('express')
const { postNewProject, getAllProject } = require('../controllers/project.controller')

const router = express.Router()

    // get all project
    router.get('/project', getAllProject)
    // post project
    router.post('/add-project', postNewProject)



  module.exports = router