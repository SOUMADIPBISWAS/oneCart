import mongoose from "mongoose";

const MONGODB_URL = "mongodb+srv://soumadipb454_db_user:EarfFX6XruLj3Zde@cluster0.1houffe.mongodb.net/OneCart"
const connectDb = async () => {
    try {
        await mongoose.connect(MONGODB_URL)
        console.log("DB Connected")

    } catch (error) {
        console.log("DB Error")
    }
}

export default connectDb