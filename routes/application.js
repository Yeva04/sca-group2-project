const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

// Submit Application
router.post('/submit', async (req, res) => {
  try {
    const newApplication = new Application(req.body);
    await newApplication.save();

    console.log('New application saved:', req.body.fullname);
    res.json({ success: true, message: 'Application submitted successfully!' });
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

module.exports = router;