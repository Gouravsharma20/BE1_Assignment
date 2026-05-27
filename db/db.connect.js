const mongoose = require("mongoose")

const dotenv = require("dotenv").config()

const mongoDbUri = process.env.MONGODB_URI

const initializeCarDatabase = async() => {
   try {
    await mongoose.connect(mongoDbUri)
    console.log("data connected successfully")

   } catch (error) {
    console.log("Error loading data",error)
   }
}

module.exports = {initializeCarDatabase}