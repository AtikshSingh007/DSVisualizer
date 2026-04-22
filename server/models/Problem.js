const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    code: { type: String, required: true },
    defaultInputs: { type: mongoose.Schema.Types.Mixed },
    inputDescription: { type: String },
    explanation: { type: String },
    timeComplexity: { type: String },
    spaceComplexity: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Problem', problemSchema);
