const mongoose = require('mongoose');

const inputFieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, enum: ['number', 'array', 'string', 'grid'], required: true },
  defaultValue: { type: mongoose.Schema.Types.Mixed, required: true },
  description: String
}, { _id: false });

const problemSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  category: { type: String, default: 'dp' },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  dpType: { type: String, enum: ['1d', '2d'], default: '1d' },
  inputFields: [inputFieldSchema],
  starterCode: { type: String, required: true },
  solutionApproach: String,
  timeComplexity: String,
  spaceComplexity: String,
}, { timestamps: true });

module.exports = mongoose.model('Problem', problemSchema);
