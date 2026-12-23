const mongoose = require("mongoose");

const bioSchema = new mongoose.Schema({
  name:String,
  about:String,
  email:String,
  instagram:String,
  linkedin:String
});

module.exports = mongoose.model("Bio", bioSchema);