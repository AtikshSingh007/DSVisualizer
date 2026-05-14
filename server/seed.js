const mongoose = require('mongoose');
require('dotenv').config();
const Problem = require('./models/Problem');
const { csesProblems } = require('./data/csesProblems');

const seedDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ds-visualizer';
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    await Problem.deleteMany({});
    console.log('Cleared existing problems');

    await Problem.insertMany(csesProblems);
    console.log(`Seeded ${csesProblems.length} CSES DP problems`);

    await mongoose.connection.close();
    console.log('Done!');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seedDB();
