const Testimonial = require("../models/testimonial.model");


//get all testimonial

const getAllTestimonial = async (req, res) => {
 try {
      const testimonial = await Testimonial.find().sort({createAt: -1})
      res.status(200).send({message: "Blogs Fetch successfully", testimonial})
    } catch (error) {
      console.error("Error face Blog", error)
      res.status(500).send({message: "Blog face Faild", error})
    }
}


// post request
const  postNewTestimonial = async (req, res) => {
    try {
          const newTestimonial = new Testimonial({
        ...req.body
    })

    const testimonial = await newTestimonial.save();
    res.status(200).send({message: "Blog created successfully", testimonial})
    } catch (error) {
      console.error("Error Creating a new Blog", error)
      res.status(500).send({message: "Blog created Faild", error})
    }

}


module.exports = {
    postNewTestimonial,
    getAllTestimonial
}