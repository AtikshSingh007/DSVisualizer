const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');
const { csesProblems } = require('../data/csesProblems');

// GET /api/problems - list all problems
router.get('/', async (req, res) => {
  try {
    // Try database first
    const problems = await Problem.find().select('-starterCode');
    if (problems.length > 0) {
      return res.json(problems);
    }
  } catch (err) {
    // DB not available
  }
  // Fallback to in-memory data
  const summary = csesProblems.map(({ starterCode, ...rest }) => rest);
  res.json(summary);
});

// GET /api/problems/:slug - get a single problem
router.get('/:slug', async (req, res) => {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug });
    if (problem) return res.json(problem);
  } catch (err) {
    // DB not available
  }
  // Fallback to in-memory
  const problem = csesProblems.find(p => p.slug === req.params.slug);
  if (!problem) return res.status(404).json({ error: 'Problem not found' });
  res.json(problem);
});

module.exports = router;
