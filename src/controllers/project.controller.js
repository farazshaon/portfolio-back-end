const Project = require("../models/project.model");


//get all testimonial

const getAllProject = async (req, res) => {
 try {
      const project = await Project.find().sort({createAt: -1})
      res.status(200).send({message: "Project Fetch successfully", project})
    } catch (error) {
      console.error("Error face Project", error)
      res.status(500).send({message: "Project face Faild", error})
    }
}


// post request
const  postNewProject = async (req, res) => {
    try {
          const newProject = new Project({
        ...req.body
    })

    const project = await newProject.save();
    res.status(200).send({message: "Project created successfully", project})
    } catch (error) {
      console.error("Error Creating a new Blog", error)
      res.status(500).send({message: "Project created Faild", error})
    }

}




module.exports = {
    getAllProject,
    postNewProject
}