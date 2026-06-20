const mongoose = require("mongoose");

const OrderSchema =
new mongoose.Schema({

  product:String,

  quantity:Number,

  total:Number

});

module.exports =
mongoose.model("Order", OrderSchema);