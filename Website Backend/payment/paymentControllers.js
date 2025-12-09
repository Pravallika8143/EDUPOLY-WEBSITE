const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = "uploads/screenshots";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/screenshots/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

function fileFilter(req, file, cb) {
  if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
    cb(null, true);
  } else {
    cb(new Error("Only JPG/PNG allowed"), false);
  }
}

const upload = multer({ storage, fileFilter });

exports.uploadMiddleware = upload.single("screenshot");


const paymentModel = require("./paymentModel");
const registerModel = require("../register/registerModel");

exports.addPayment = async (req, res) => {
  try {
    console.log("FILE RECEIVED:", req.file);

    const {
      registrationId,
      totalFee,
      amountPaid,
      due,
      paymentMode,
      notes
    } = req.body;

    const reg = await registerModel.findById(registrationId);
    if (!reg)
      return res.json({ message: "Registration not found" });

    const screenshotFile = req.file ? req.file.filename : null;

    const payment = await paymentModel.create({
      userId: req.user.id,
      registrationId,
      username: reg.username,
      totalFee,
      amountPaid,
      due,
      paymentMode,
      notes,
      screenshot: screenshotFile,
      status: "pending"
    });

    res.json({
      message: "Payment request submitted for admin approval",
      payment
    });
  } catch (err) {
    res.json({ error: err.message });
  }
};


exports.pendingPayments = async (req, res) => {
  try {
    const payments = await paymentModel
      .find({ status: "pending" })
      .populate("userId", "username email mobilenumber")
      .populate("registrationId", "technology totalFee");

    res.json({ success: true, data: payments });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};


exports.approvePayment = async (req, res) => {
  try {
    const payment = await paymentModel.findById(req.params.id);
    if (!payment) return res.json({ message: "Payment not found" });

    payment.status = "approved";
    await payment.save();

    const reg = await registerModel.findById(payment.registrationId);
    reg.amountPaid = Number(reg.amountPaid) + Number(payment.amountPaid);
    await reg.save();

    res.json({ message: "Payment approved successfully" });
  } catch (err) {
    res.json({ error: err.message });
  }
};


exports.rejectPayment = async (req, res) => {
  try {
    const payment = await paymentModel.findById(req.params.id);
    if (!payment) return res.json({ message: "Payment not found" });

    payment.status = "rejected";
    await payment.save();

    res.json({ message: "Payment rejected" });
  } catch (err) {
    res.json({ error: err.message });
  }
};