const express = require('express')
const { getAllBolgs, getSingleBlog,postNewBlog,deleteBlog, updateBlog } = require('../controllers/blog.controllers')

const router = express.Router()

  // get all blogs
  router.get('/blogs', getAllBolgs)

  // get single data
  router.get('/blogs/:id', getSingleBlog)

  // post a new blog
  router.post('/add-blog', postNewBlog)

  // delete a blog
  router.delete('/blogs/:id', deleteBlog)

// update blog
router.put('/blogs/:id', updateBlog)

module.exports = router