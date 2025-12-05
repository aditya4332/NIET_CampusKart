



const Item = require('../models/Item');
const cloudinary = require('../config/cloudinary');

// Add new item
exports.addItem = async (req, res) => {
  try {
    let images = [];
    if(req.files){
      for(const file of req.files){
        const result = await cloudinary.uploader.upload(file.path, { folder: 'items' });
        images.push(result.secure_url);
      }
    }
    const newItem = new Item({ ...req.body, images, sellerId: req.user._id });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Error adding item: ' + err.message });
  }
};

// Get all items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate('sellerId', 'name college')
      .sort({ createdAt: -1 });
    res.json(items);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching items: ' + err.message });
  }
};

// Delete item
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    // Only the seller can delete
    if (item.sellerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    await item.deleteOne(); // safer than remove()
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while deleting item' });
  }
};

// Update item
exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    if (item.sellerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    Object.assign(item, req.body);
    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Error updating item: ' + err.message });
  }
};
