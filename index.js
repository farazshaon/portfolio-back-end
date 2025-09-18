const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');
const cors = require('cors')

require('dotenv').config()

// middleware
app.use(express.json())
app.use(cors())

// routes
const blogRoutes = require('./src/routes/blog.routes')
const testimonialRoutes = require('./src/routes/testimonial.routes')
const projectRoutes = require('./src/routes/project.routes')
const serviceRoutes = require('./src/routes/service.routes')


app.use('/', blogRoutes)
app.use('/', testimonialRoutes)
app.use('/', projectRoutes)
app.use('/', serviceRoutes)

// mongoose configer
async function main() {
  await mongoose.connect(process.env.DB_URL);
  
  app.get('/', (req, res) => {
    res.send('Hello World!')
  })
  
}
main().then(() => console.log('MongoDB Connect Successfully!')).catch(err => console.log(err));





app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
