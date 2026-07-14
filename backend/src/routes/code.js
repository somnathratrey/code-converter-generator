const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const llmService = require('../services/llmService');
const dbConfig = require('../config/db');
const dbFallback = require('../services/dbFallback');
const { CodeHistory, Feedback } = require('../models/schemas');

// Helper to save history
async function saveToHistory(userId, prompt, sourceLang, targetLang, generatedCode, convertedCode) {
  try {
    const historyData = {
      userId,
      prompt: prompt || '',
      sourceLanguage: sourceLang || '',
      targetLanguage: targetLang || '',
      generatedCode: generatedCode || '',
      convertedCode: convertedCode || ''
    };

    if (dbConfig.useFallback()) {
      await dbFallback.createHistory(historyData);
    } else {
      const historyItem = new CodeHistory(historyData);
      await historyItem.save();
    }
  } catch (err) {
    console.error('Failed to log code history:', err.message);
  }
}

// @route   GET api/code/status
// @desc    Get AI Provider and Database status
// @access  Private
router.get('/status', auth, (req, res) => {
  res.json({
    aiProvider: llmService.getProvider(),
    databaseFallback: dbConfig.useFallback()
  });
});

// @route   POST api/code/generate
// @desc    Generate code from natural language prompt
// @access  Private
router.post('/generate', auth, async (req, res) => {
  const { prompt, language } = req.body;
  if (!prompt || !language) {
    return res.status(400).json({ msg: 'Please provide both prompt and target language.' });
  }

  try {
    const result = await llmService.generateCode(prompt, language);
    
    // Save to history
    await saveToHistory(req.user.id, prompt, '', language, result.code, '');

    res.json({
      code: result.code,
      message: result.message,
      provider: llmService.getProvider()
    });
  } catch (err) {
    console.error('Code generation endpoint error:', err.message);
    res.status(500).send('Server error generating code.');
  }
});

// @route   POST api/code/convert
// @desc    Convert source code between languages
// @access  Private
router.post('/convert', auth, async (req, res) => {
  const { sourceCode, sourceLang, targetLang } = req.body;
  if (!sourceCode || !sourceLang || !targetLang) {
    return res.status(400).json({ msg: 'Please provide sourceCode, sourceLang, and targetLang.' });
  }

  try {
    const result = await llmService.convertCode(sourceCode, sourceLang, targetLang);
    
    // Save to history
    await saveToHistory(req.user.id, `Convert from ${sourceLang} to ${targetLang}`, sourceLang, targetLang, sourceCode, result.code);

    res.json({
      code: result.code,
      message: result.message,
      provider: llmService.getProvider()
    });
  } catch (err) {
    console.error('Code conversion endpoint error:', err.message);
    res.status(500).send('Server error converting code.');
  }
});

// @route   POST api/code/explain
// @desc    Get line-by-line explanation of code
// @access  Private
router.post('/explain', auth, async (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ msg: 'Please provide code to explain.' });
  }

  try {
    const explanation = await llmService.explainCode(code);
    res.json({ explanation });
  } catch (err) {
    console.error('Code explanation endpoint error:', err.message);
    res.status(500).send('Server error explaining code.');
  }
});

// @route   POST api/code/optimize
// @desc    Get performance recommendations and optimized code
// @access  Private
router.post('/optimize', auth, async (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ msg: 'Please provide code to optimize.' });
  }

  try {
    const result = await llmService.optimizeCode(code);
    res.json({
      suggestions: result.suggestions,
      code: result.code
    });
  } catch (err) {
    console.error('Code optimization endpoint error:', err.message);
    res.status(500).send('Server error optimizing code.');
  }
});

// @route   POST api/code/debug
// @desc    Detect errors and output debugged code
// @access  Private
router.post('/debug', auth, async (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ msg: 'Please provide code to debug.' });
  }

  try {
    const result = await llmService.debugCode(code);
    res.json({
      issues: result.issues,
      correctedCode: result.correctedCode
    });
  } catch (err) {
    console.error('Code debugging endpoint error:', err.message);
    res.status(500).send('Server error debugging code.');
  }
});

// @route   GET api/code/history
// @desc    Retrieve user's code generation and conversion history
// @access  Private
router.get('/history', auth, async (req, res) => {
  try {
    let list = [];
    if (dbConfig.useFallback()) {
      list = await dbFallback.getHistoryByUser(req.user.id);
    } else {
      list = await CodeHistory.find({ userId: req.user.id }).sort({ timestamp: -1 });
    }
    res.json(list);
  } catch (err) {
    console.error('Retrieve history error:', err.message);
    res.status(500).send('Server error retrieving history.');
  }
});

// @route   POST api/code/feedback
// @desc    Submit user experience feedback
// @access  Private
router.post('/feedback', auth, async (req, res) => {
  const { rating, comments } = req.body;
  if (!rating) {
    return res.status(400).json({ msg: 'Please select a star rating.' });
  }

  try {
    let feedbackItem = null;
    const feedbackData = {
      userId: req.user.id,
      rating: Number(rating),
      comments: comments || ''
    };

    if (dbConfig.useFallback()) {
      feedbackItem = await dbFallback.createFeedback(feedbackData);
    } else {
      const created = new Feedback(feedbackData);
      feedbackItem = await created.save();
    }

    res.json({
      msg: 'Feedback submitted successfully. Thank you!',
      feedback: feedbackItem
    });
  } catch (err) {
    console.error('Submit feedback error:', err.message);
    res.status(500).send('Server error submitting feedback.');
  }
});

module.exports = router;
