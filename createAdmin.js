const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("./models/User"); // path to your User model

async function createAdmin() {
  await mongoose.connect("mongodb://localhost:27017/your_db_name");

  const passwordHash = await bcrypt.hash("admin123", 8);

  await User.create({
    email: "admin@mail.com",
    passwordHash,
    isAdmin: true
  });

  console.log("Admin created successfully");
  await mongoose.disconnect();
}

createAdmin();
