const mongoose = require("mongoose");

const technologySchema = new mongoose.Schema(
  {
    technology: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    totalFee: { type: Number, default: 0 },
   
},
  { timestamps: true }
);

var technologyModel = mongoose.model("technology", technologySchema);
module.exports=technologyModel;