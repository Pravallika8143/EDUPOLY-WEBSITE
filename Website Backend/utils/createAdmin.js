const users= require("../User/userModel");

async function createDefaultAdmin() {
  try {
    const adminExists = await users.findOne({ role: "admin" });

    if (adminExists) {
      console.log("Admin exists...!");
      return;
    }

    const admin = new users({
      username: "Pravallika",
      email: "pravallika@gmail.com",
      mobilenumber: "8143820160",
      password: "Pravallika@123",  
      role: "admin",
    });
    await admin.save();
    console.log("Admin created");
  } catch (error) {
    console.error("Error:", error);
  }
}

module.exports = createDefaultAdmin;