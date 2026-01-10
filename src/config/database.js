const mongoose = require("mongoose")

const connectDB = async() => {
 await mongoose.connect("mongodb+srv://lekhadev:lekhadev@clusterdevtinder.bzgtqbe.mongodb.net/?appName=Clusterdevtinder")
}

module.exports = connectDB
