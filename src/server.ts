import express from 'express'
import dotenv from 'dotenv'
dotenv.config()

import sequelize from './db/models/sequelize.js'
import { applicationRouter } from './routers/route.js'


const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/app',applicationRouter)


app.listen(process.env.PORT, async() => {
  console.log(`Server is running on port ${process.env.PORT}`)
  try{
    await sequelize.authenticate()
    console.log('Database connecion has been established sucessfully')
  }catch(err){
    console.log(err)
  }
})

