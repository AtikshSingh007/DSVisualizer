const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');

// Get all problems
router.get('/', async (req, res) => {
  try {
    const problems = await Problem.find().select('-code');
    res.json(problems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single problem by slug
router.get('/:slug', async (req, res) => {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug });
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.json(problem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new problem
router.post('/', async (req, res) => {
  try {
    const problem = new Problem(req.body);
    await problem.save();
    res.status(201).json(problem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
