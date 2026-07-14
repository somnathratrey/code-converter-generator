const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', '..', 'data', 'local_db.json');
const dirPath = path.dirname(dbPath);

// Ensure directory and file exist
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath, { recursive: true });
}

if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify({ users: [], history: [], feedback: [] }, null, 2));
}

// Helper to read database
function readDB() {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading fallback DB:', err);
    return { users: [], history: [], feedback: [] };
  }
}

// Helper to write database
function writeDB(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('Error writing fallback DB:', err);
    return false;
  }
}

module.exports = {
  // Users Operations
  findUserByEmail: async (email) => {
    const db = readDB();
    return db.users.find(u => u.email === email) || null;
  },

  findUserById: async (id) => {
    const db = readDB();
    return db.users.find(u => u.userId === id || u._id === id) || null;
  },

  createUser: async (userData) => {
    const db = readDB();
    const newUser = {
      _id: Date.now().toString(),
      userId: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password, // already hashed by caller
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    writeDB(db);
    return newUser;
  },

  updateUserProfile: async (userId, updateData) => {
    const db = readDB();
    const userIndex = db.users.findIndex(u => u.userId === userId || u._id === userId);
    if (userIndex === -1) return null;
    
    db.users[userIndex] = {
      ...db.users[userIndex],
      name: updateData.name || db.users[userIndex].name,
      // If updating password
      password: updateData.password || db.users[userIndex].password
    };
    writeDB(db);
    return db.users[userIndex];
  },

  // Code History Operations
  createHistory: async (historyData) => {
    const db = readDB();
    const newHistory = {
      _id: Date.now().toString(),
      historyId: Date.now().toString(),
      userId: historyData.userId,
      prompt: historyData.prompt || '',
      sourceLanguage: historyData.sourceLanguage || '',
      targetLanguage: historyData.targetLanguage || '',
      generatedCode: historyData.generatedCode || '',
      convertedCode: historyData.convertedCode || '',
      explanation: historyData.explanation || '',
      optimization: historyData.optimization || '',
      timestamp: new Date().toISOString()
    };
    db.history.push(newHistory);
    writeDB(db);
    return newHistory;
  },

  getHistoryByUser: async (userId) => {
    const db = readDB();
    return db.history
      .filter(h => h.userId === userId)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  },

  // Feedback Operations
  createFeedback: async (feedbackData) => {
    const db = readDB();
    const newFeedback = {
      _id: Date.now().toString(),
      feedbackId: Date.now().toString(),
      userId: feedbackData.userId,
      rating: Number(feedbackData.rating),
      comments: feedbackData.comments || '',
      timestamp: new Date().toISOString()
    };
    db.feedback.push(newFeedback);
    writeDB(db);
    return newFeedback;
  },

  getFeedbacks: async () => {
    const db = readDB();
    return db.feedback;
  }
};
