const registerModel = require("../register/registerModel");
const userModel = require("../user/userModel");
// exports.addRegister = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const {
//       username,
//       email,
//       mobilenumber,
//       technology,
//       totalFee,
//       amountPaid,
//       installmentType,
//     } = req.body;
//     const newRegister = await registerModel.create({
//       userId,
//       username,
//       email,
//       mobilenumber,
//       technology,
//       totalFee,
//       amountPaid,
//       installmentType,
//       createdAt: new Date()
//     });
//     await userModel.findByIdAndUpdate(
//       userId,
//       {
//         $push: {
//           registeredCourses: {
//             registerId: newRegister._id, 
//             technology,
//             totalFee,
//             installmentType,
//             joinDate: new Date()
//           }
//         }
//       }
//     );
//   res.json({ success: true, message: "Registered Successfully" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

exports.addRegister = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      username,
      email,
      mobilenumber,
      technology,
      totalFee,
      amountPaid,
      installmentType,
    } = req.body;
    const newRegister = await registerModel.create({
      userId,
      username,
      email,
      mobilenumber,
      technology,
      totalFee,
      amountPaid,
      installmentType,
      createdAt: new Date(),
    });
    await userModel.findByIdAndUpdate(
      userId,
      {
        $push: {
          registeredCourses: {
            registerId: newRegister._id,
            technology,
            totalFee,
            installmentType,
            joinDate: new Date(),
          },
        },
      }
    );
    const io = req.app.get("io");
    if (io) {
      io.to("admins").emit("NEW_REGISTRATION", {
        registerId: newRegister._id,
        username,
        technology,
        totalFee,
      });
    }
    res.json({
      success: true,
      message: "Registered Successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};


exports.getAllRegisters = async (req, res) => {
  try {
    const students = await registerModel.find().sort({ createdAt: -1 });
    // console.log(students)
    return res.json({ success: true, data: students });
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
};

exports.updateRegister = async (req, res) => {
  try {
    const data = await registerModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!data) {
      return res.json({ success: false, message: "Record not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

exports.deleteRegister = async (req, res) => {
  try {
    const registerId = req.params.id;
    const reg = await registerModel.findById(registerId);
    if (!reg) return res.json({ success: false, message: "Register not found" });
      if (reg.userId) {
      await userModel.updateOne(
        { _id: reg.userId, "registeredCourses.registerId": registerId },
        { $set: { "registeredCourses.$.status": "completed" } }
      );
    }
    await registerModel.findByIdAndUpdate(registerId, { status: "completed" });
    return res.json({ success: true, message: "Registration marked as completed" });
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
};

exports.getRegisterById = async (req, res) => {
  try {
    const id = req.params.id;
    const register = await registerModel.findById(id);
    if (!register) {
      return res.json({
        success: false,
        message: "Student not found",
      });
    }
    return res.json({
      success: true,
      data: register,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

exports.getUserCourses = async (req, res) => {
  try {
    const userId = req.params.id;  
    console.log("Fetching courses for user:", userId);
    const user = await userModel.findById(userId);
    console.log(user);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    res.json({
      success: true,
      courses: user.registeredCourses,
    });
    } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

exports.addCourse = async (req, res) => {
  try {
    const userId = req.user.id;
    const { technology, totalFee, installmentType } = req.body;
    await registerModel.create({
      userId,
      username: user.username,
      email: user.email,
      mobilenumber: user.mobilenumber,
      technology,
      totalFee,
      installmentType,
      createdAt: new Date()
    });
    res.send({ success: true, msg: "Course Registered" });
  } catch (err) {
    res.send({ success: false, msg: "Server Error" });
  }
};

exports.getByUserId=async (req, res) => {
  try {
    const regs = await registerModel.find({ userId: req.params.id });
    res.json({ success: true, data: regs });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};

exports.createRegister = async (req, res) => {
  try {
    const { totalFee, installmentCount, installmentAmount } = req.body;

    const reg = new registerModel({
      ...req.body,
      amountPaid: 0,
      remainingFee: totalFee,           
      installmentType: installmentCount,
      installments: installmentCount,   
      installmentAmount: installmentAmount,
      status: "active",
    });

    await reg.save();
    res.json({ success: true, data: reg });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

exports.getNewRegistrations = async (req, res) => {
  try {
    const count = await registerModel.countDocuments({ isNew: true });
    res.json({ success: true, count });
  } catch (e) {
    res.json({ success: false, message: e.message });
  }
};

exports.clearNewRegistrations = async (req, res) => {
  try {
    await registerModel.updateMany(
      { isNew: true },
      { $set: { isNew: false } }
    );
    res.json({ success: true });
  } catch (e) {
    res.json({ success: false, message: e.message });
  }
};
