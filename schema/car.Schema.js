const { model, default: mongoose } = require("mongoose")

const carSchema = new mongoose.Schema({
    brand:{type:String,required:true},
    model:{type:String,required:true},
    year:{type:Number,required:true},
    bodyStyle:{type:String,required:true},
    fuelType:{type:String,enum:['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Other']},
    transmission:{type:String,enum:['Manual', 'Automatic', 'Other']},
    engine:{type:String,required:true},
    mileage:{type:Number,required:true},
    color:{type:String,required:true},
    price:{type:Number,required:true},
    condition:{type:String,enum:['New', 'Used']},
    description:String,
    photos:[String],
    inMarket:Boolean

},{ timestamps: true })



const carModel = mongoose.model("Car",carSchema)

module.exports = carModel