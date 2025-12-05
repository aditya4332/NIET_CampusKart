// const mongoose = require('mongoose');

// const itemSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: String,
//   category: { type: String, required: true },
//   price: { type: Number, required: true },
//   images: [String],
//   sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   status: { type: String, default: 'available' }
// }, { timestamps: true });

// module.exports = mongoose.model('Item', itemSchema);



//updated with contack detils


const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  price: Number,
  contact: String,
  branch: String,   // new
  year: String,     // new
  images: [String],
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Item', itemSchema);
