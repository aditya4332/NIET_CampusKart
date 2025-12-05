const express = require('express');
const router = express.Router();
const { addItem, getItems, deleteItem, updateItem } = require('../controllers/itemController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, upload.array('images',5), addItem);
router.get('/', getItems);
router.delete('/:id', protect, deleteItem);
router.put('/:id', protect, updateItem);
router.get('/:id', getItems); // optional single item fetch

module.exports = router;
