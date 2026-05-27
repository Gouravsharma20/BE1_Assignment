const dotenv = require("dotenv").config()

const { default: mongoose } = require("mongoose")
const {initializeCarDatabase} =   require("./db/db.connect.js")

const carModel = require("./schema/car.Schema.js")

const fs = require("fs")

const jsonData = fs.readFileSync("./data/cars.json","utf-8")

const carData = JSON.parse(jsonData)

async function seedData(){
    try{
        await initializeCarDatabase()
        for (car of carData) {
            const newCar = new carModel({
                brand:car.brand,
                model:car.model,
                year:car.year,
                bodyStyle:car.bodyStyle,
                fuelType:car.fuelType,
                transmission:car.transmission,
                engine:car.engine,
                mileage:car.mileage,
                color:car.color,
                price:car.price,
                condition:car.condition,
                description:car.description,
                photos:car.photos,
                inMarket:car.inMarket
            })
            await newCar.save()
            console.log(newCar.brand)
        }
        console.log("data saved successfully")
        

    } catch(error){console.log("error seeding data in database" , error)
        
    }
    

}



seedData()