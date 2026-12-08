
require("dotenv").config();

const mongoose = require("mongoose");
const Hub = require("./models/Hub");

async function seedHubs() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Hub.deleteMany({});

    await Hub.insertMany([
      {
        name: "Surat Main Hub",
        city: "Surat",
        pincode: "395001",
        isOperational: true
      },
      {
        name: "Ahmedabad Central Hub",
        city: "Ahmedabad",
        pincode: "380001",
        isOperational: true
      },
      {
        name: "Mumbai Hub",
        city: "Mumbai",
        pincode: "400001",
        isOperational: false
      }
    ]);

    console.log("Three sample hubs inserted successfully");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedHubs();
