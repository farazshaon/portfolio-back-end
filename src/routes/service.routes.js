const express = require('express')
const { postNewService, getAllService } = require('../controllers/service.controllers')
const router = express.Router()

router.get('/service', getAllService)
router.post('/add-service', postNewService)

module.exports = router