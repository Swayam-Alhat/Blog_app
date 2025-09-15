import mongoose from "mongoose";

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB connected Successfully");
  } catch (error) {
    console.log("DB connection Error:", error.message);
  }
};

export default connectToDB;
