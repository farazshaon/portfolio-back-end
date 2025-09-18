const Blog = require("../models/blog.model")

// get all bloga

const getAllBolgs =  async (req, res) => {

    try {
      const blogs = await Blog.find().sort({createAt: -1})
      res.status(200).send({message: "Blogs Fetch successfully", blogs})
    } catch (error) {
      console.error("Error face Blog", error)
      res.status(500).send({message: "Blog face Faild", error})
    }

  }

// get single blogs
const getSingleBlog = async(req, res) => {
    try {
      const {id} = req.params
      const blogs = await Blog.findById(id)
       if(!blogs) {
        return res.status(404).send({message: "Not found"})
       }
        res.status(200).send({message: "single Blogs", blogs})

    } catch (error) {
       console.error("Error face Blog", error)
      res.status(500).send({message: "Blog face Faild", error})
    }
  }

  // new blog post
  const postNewBlog =  async(req, res) => {

    try {
          const newBlog = new Blog({
        ...req.body
    })

    const blog = await newBlog.save();
    res.status(200).send({message: "Blog created successfully", blog})
    } catch (error) {
      console.error("Error Creating a new Blog", error)
      res.status(500).send({message: "Blog created Faild", error})
    }

  }

  // delete blogs
  const deleteBlog = async(req, res) => {
        const {id} = req.params
    try {
        const deleteblogs = await Blog.findByIdAndDelete(id)
       if(!deleteblogs) {
        return res.status(404).send({message: "Not found"})
       }
        res.status(200).send({message: "Delete successfully", deleteblogs})
    } catch (error) {
        res.status(500).send({message: "Error fetching blog", error})
    }
}

// update blog
const updateBlog =  async (req, res) => {
    const {id} = req.params
    try {
        const updateBlog = await Blog.findByIdAndUpdate(id, req.body, {new:true})

         if(!updateBlog) {
        return res.status(404).send({message: "Not found"})
       }

         res.status(200).send({message: "Update successfully", updateBlog})
    } catch (error) {
        res.status(500).send({message: "Error fetching blog", error})
    }
}

module.exports = {
    getAllBolgs,
    getSingleBlog,
    postNewBlog,
    deleteBlog,
    updateBlog
}