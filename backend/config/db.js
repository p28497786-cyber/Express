import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://prashant:7645967503@cluster0.tili52f.mongodb.net/food-del"
  );
  console.log("DB Connected");
};
