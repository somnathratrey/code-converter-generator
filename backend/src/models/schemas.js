const mongoose = require('mongoose');

// User Schema
const UserSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true, default: () => Date.now().toString() },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// CodeHistory Schema
const CodeHistorySchema = new mongoose.Schema({
  historyId: { type: String, required: true, unique: true, default: () => Date.now().toString() },
  userId: { type: String, required: true },
  prompt: { type: String, default: '' },
  sourceLanguage: { type: String, default: '' },
  targetLanguage: { type: String, default: '' },
  generatedCode: { type: String, default: '' },
  convertedCode: { type: String, default: '' },
  explanation: { type: String, default: '' },
  optimization: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

// Feedback Schema
const FeedbackSchema = new mongoose.Schema({
  feedbackId: { type: String, required: true, unique: true, default: () => Date.now().toString() },
  userId: { type: String, required: true },
  rating: { type: Number, required: true },
  comments: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const CodeHistory = mongoose.model('CodeHistory', CodeHistorySchema);
const Feedback = mongoose.model('Feedback', FeedbackSchema);

module.exports = { User, CodeHistory, Feedback };
