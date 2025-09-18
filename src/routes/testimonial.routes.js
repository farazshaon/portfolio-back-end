const express = require('express')
const { postNewTestimonial, getAllTestimonial } = require('../controllers/testimonial.controller')

const router = express.Router()

  // get all testimonial
  router.get('/testimonial', getAllTestimonial)
  // post a new testimonial
  router.post('/add-testimonial', postNewTestimonial)


  module.exports = router