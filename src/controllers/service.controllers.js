const Service = require("../models/services.model");




const getAllService = async (req, res) => {
 try {
      const service = await Service.find().sort({createAt: -1})
      res.status(200).send({message: "service Fetch successfully", service})
    } catch (error) {
      console.error("Error face service", error)
      res.status(500).send({message: "service face Faild", error})
    }
}



// post request
const  postNewService = async (req, res) => {
    try {
          const newService = new Service({
        ...req.body
    })

    const service = await newService.save();
    res.status(200).send({message: "service created successfully", service})
    } catch (error) {
      console.error("Error Creating a new service", error)
      res.status(500).send({message: "service created Faild", error})
    }

}



module.exports = {
    postNewService,
    getAllService
}