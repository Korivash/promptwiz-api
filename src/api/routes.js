const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// In-memory data store (replace with database later)
const users = [];
let prompts = [];
let llmResults = [];
let feedbackData = [];

// Middleware for authentication (API key)
const authenticateApiKey = (req, res, next) => {
  const apiKey = req.header('X-API-Key');
  if (!apiKey) {
    return res.status(401).json({ message: 'No API key provided' });
  }

  // In a real application, you would check the API key against a database
  const user = users.find(user => user.api_key === apiKey);
  if (!user) {
    return res.status(401).json({ message: 'Invalid API key' });
  }

  req.user = user;
  next();
};

// User registration
router.post('/users/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //Check if user exists
    if (users.find(user => user.username === username || user.email === email)){
        return res.status(400).json({message: 'Username or email already exists'});
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      user_id: uuidv4(),
      username,
      email,
      password_hash: hashedPassword,
      api_key: uuidv4(), // Generate API key
      created_at: new Date()
    };
    users.push(newUser);
    res.status(201).json({ message: 'User registered successfully', user_id: newUser.user_id, api_key: newUser.api_key });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// User login
router.post('/users/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = users.find(user => user.username === username);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create and assign a token
    const token = jwt.sign({user_id: user.user_id}, process.env.JWT_SECRET);

    res.status(200).json({ message: 'Login successful', token: token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Get current user information (requires authentication)
router.get('/users/me', authenticateApiKey, (req, res) => {
  res.json(req.user);
});

// Generate prompts
router.post('/prompts/generate', authenticateApiKey, (req, res) => {
  const { intent, style, tone, level_of_detail, llm_model } = req.body;

  // Basic validation
  if (!intent || !llm_model) {
    return res.status(400).json({ message: 'Intent and LLM model are required' });
  }

  //Dummy prompt generation logic (replace with actual AI-powered logic)
  const prompt_text = `Write a ${style || 'normal'} story with a ${tone || 'neutral'} tone and ${level_of_detail || 'some'} detail about ${intent}. Optimized for ${llm_model}.`;

  const newPrompt = {
    prompt_id: uuidv4(),
    user_id: req.user.user_id,
    created_at: new Date(),
    intent,
    style,
    tone,
    level_of_detail,
    llm_model,
    prompt_text
  };

  prompts.push(newPrompt);

  res.status(201).json(newPrompt);
});

// Get a specific prompt
router.get('/prompts/:prompt_id', authenticateApiKey, (req, res) => {
  const { prompt_id } = req.params;
  const prompt = prompts.find(p => p.prompt_id === prompt_id);

  if (!prompt) {
    return res.status(404).json({ message: 'Prompt not found' });
  }

  res.json(prompt);
});

// Submit LLM result
router.post('/llm_results', authenticateApiKey, (req, res) => {
  const { prompt_id, output_text, latency, llm_model, quality_score } = req.body;

  if (!prompt_id || !output_text || !llm_model) {
    return res.status(400).json({ message: 'Prompt ID, output text, and LLM model are required' });
  }

  const prompt = prompts.find(p => p.prompt_id === prompt_id);
  if (!prompt) {
    return res.status(400).json({message: 'Prompt not found'});
  }

  const newLLMResult = {
    result_id: uuidv4(),
    prompt_id,
    created_at: new Date(),
    output_text,
    latency,
    llm_model,
    quality_score: quality_score || null // Optional quality score
  };

  llmResults.push(newLLMResult);

  res.status(201).json(newLLMResult);
});

// Submit feedback
router.post('/feedback', authenticateApiKey, (req, res) => {
  const { result_id, rating, comment } = req.body;

  if (!result_id || !rating) {
    return res.status(400).json({ message: 'Result ID and rating are required' });
  }

  const llmResult = llmResults.find(r => r.result_id === result_id);
  if (!llmResult) {
    return res.status(400).json({message: 'LLM Result not found.'});
  }

  const newFeedback = {
    feedback_id: uuidv4(),
    result_id,
    user_id: req.user.user_id,
    created_at: new Date(),
    rating,
    comment: comment || null // Optional comment
  };

  feedbackData.push(newFeedback);

  res.status(201).json(newFeedback);
});

// List supported LLM models
router.get('/models', authenticateApiKey, (req, res) => {
  //In a real app, this would be fetched from a config or database
  const supportedModels = ['GPT-3', 'Bard', 'Llama 2'];
  res.json(supportedModels);
});

module.exports = router;
