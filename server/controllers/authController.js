const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.signup = async (req, res) => {
  const { name, email, password, college } = req.body;
  try {
    let user = await User.findOne({ email });
    if(user) return res.status(400).json({ message: 'User already exists' });

    user = await User.create({ name, email, password, college });
    res.status(201).json({ 
      _id: user._id, name: user.name, email: user.email, token: generateToken(user._id)
    });
  } catch(err) { res.status(500).json({ message: err.message }); }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if(user && (await user.matchPassword(password))) {
      res.json({ 
        _id: user._id, name: user.name, email: user.email, token: generateToken(user._id)
      });
    } else { res.status(401).json({ message: 'Invalid credentials' }); }
  } catch(err){ res.status(500).json({ message: err.message }); }
};
