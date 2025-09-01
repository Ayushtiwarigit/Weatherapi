import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
};


export const signup = async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;

    // Check if passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, error: true, message: 'Passwords do not match' });
    }

    // Check for existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, error: true, message: 'User already exists' });
    }

    // Create user — password is hashed in model
    const user = new User({ email, password });
    await user.save();

    return res.status(201).json({
      success: true,
      error: false,
      message: 'Signup successful',
      email: user.email
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ success: false, error: true, message: 'Server error' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, error: true, message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: true, message: 'Invalid password' });
    }

    const token = createToken(user._id);

    return res.json({
      success: true,
      error: false,
      message: 'Login successful',
      token
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, error: true, message: 'Server error' });
  }
};

