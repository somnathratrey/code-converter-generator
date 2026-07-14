const mongoose = require('mongoose');

let isFallbackActive = false;

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/code-converter';
    console.log(`Attempting to connect to MongoDB...`);
    
    // Set connection timeout to 3 seconds so we fail fast to fallback if MongoDB is not running
    await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 3000
    });
    
    console.log(`MongoDB Connected successfully!`);
    isFallbackActive = false;
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}`);
    console.log(`>>> AUTOMATIC FALLBACK ACTIVATED: Operating with JSON Database (data/local_db.json) <<<`);
    console.log(`Hint: To run a local MongoDB quickly, use Docker:`);
    console.log(`  docker run -d --rm -p 27017:27017 --name code-converter-mongo mongo:6.0`);
    console.log(`Or set the MONGODB_URI env var to a MongoDB Atlas connection string.`);
    isFallbackActive = true;
  }
};

module.exports = {
  connectDB,
  useFallback: () => isFallbackActive
};
