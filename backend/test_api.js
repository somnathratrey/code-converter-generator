const API_BASE = 'http://localhost:5000';
const testEmail = `tester_${Date.now()}@example.com`;
const testPassword = 'password123';
const testName = 'Integration Tester';

let token = '';
let userId = '';

async function runTests() {
  console.log('--- Starting API Integration Tests (using native fetch) ---');
  
  try {
    // 1. Register User
    console.log('\n[Test 1] Registering test user...');
    const registerRes = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: testName, email: testEmail, password: testPassword })
    });
    
    if (!registerRes.ok) {
      throw new Error(`Registration failed: ${registerRes.status} ${await registerRes.text()}`);
    }
    
    const registerData = await registerRes.json();
    token = registerData.token;
    userId = registerData.user.id;
    console.log('✅ Registration Successful!');
    console.log(`- Token received (truncated): ${token.substring(0, 30)}...`);
    console.log(`- User ID: ${userId}`);

    // 2. Login User
    console.log('\n[Test 2] Logging in with new credentials...');
    const loginRes = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    
    if (!loginRes.ok) {
      throw new Error(`Login failed: ${loginRes.status}`);
    }
    console.log('✅ Login Successful!');
    
    // Set headers for subsequent authenticated requests
    const headers = { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    };

    // 3. Get User Profile
    console.log('\n[Test 3] Fetching user profile details...');
    const profileRes = await fetch(`${API_BASE}/api/auth/profile`, { headers });
    if (!profileRes.ok) throw new Error(`Profile fetch failed: ${profileRes.status}`);
    const profileData = await profileRes.json();
    console.log('✅ Profile Fetched!');
    console.log(`- User Name: ${profileData.name}`);
    console.log(`- User Email: ${profileData.email}`);

    // 4. Generate Code
    console.log('\n[Test 4] Requesting code generation (Language: Python, Prompt: "prime number check")...');
    const genRes = await fetch(`${API_BASE}/api/code/generate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Write a function to check if a number is prime',
        language: 'Python'
      })
    });
    if (!genRes.ok) throw new Error(`Code generation failed: ${genRes.status} ${await genRes.text()}`);
    const genData = await genRes.json();
    console.log('✅ Code Generation Successful!');
    console.log('- Generated Code Preview:\n', genData.code.substring(0, 150), '\n...');

    // 5. Convert Code
    console.log('\n[Test 5] Requesting code conversion (JS to Python)...');
    const convertRes = await fetch(`${API_BASE}/api/code/convert`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sourceCode: 'function factorial(n) { return n <= 1 ? 1 : n * factorial(n-1); }',
        sourceLang: 'JavaScript',
        targetLang: 'Python'
      })
    });
    if (!convertRes.ok) throw new Error(`Code conversion failed: ${convertRes.status}`);
    const convertData = await convertRes.json();
    console.log('✅ Code Conversion Successful!');
    console.log('- Converted Code Preview:\n', convertData.code.substring(0, 150), '\n...');

    // 6. Explain Code
    console.log('\n[Test 6] Requesting code explanation...');
    const explainRes = await fetch(`${API_BASE}/api/code/explain`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ code: genData.code })
    });
    if (!explainRes.ok) throw new Error(`Code explanation failed: ${explainRes.status}`);
    const explainData = await explainRes.json();
    console.log('✅ Code Explanation Successful!');
    console.log('- Explanation Preview:\n', explainData.explanation.substring(0, 150), '\n...');

    // 7. Get History
    console.log('\n[Test 7] Fetching user interaction history log...');
    const historyRes = await fetch(`${API_BASE}/api/code/history`, { headers });
    if (!historyRes.ok) throw new Error(`History fetch failed: ${historyRes.status}`);
    const historyData = await historyRes.json();
    console.log('✅ History Log Fetched!');
    console.log(`- Total History Items found: ${historyData.length}`);
    if (historyData.length >= 2) {
      console.log('✅ History contains both the generated code and the converted code!');
    } else {
      throw new Error('History count mismatch!');
    }

    // 8. Submit Feedback
    console.log('\n[Test 8] Submitting rating and feedback comments...');
    const feedbackRes = await fetch(`${API_BASE}/api/code/feedback`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        rating: 5,
        comments: 'Excellent code conversion and lightning-fast local fallback database!'
      })
    });
    if (!feedbackRes.ok) throw new Error(`Feedback submission failed: ${feedbackRes.status}`);
    const feedbackData = await feedbackRes.json();
    console.log('✅ Feedback Submitted!');
    console.log(`- Response Message: ${feedbackData.msg}`);

    console.log('\n--- ALL API INTEGRATION TESTS PASSED SUCCESSFULLY! 🚀 ---');
  } catch (err) {
    console.error('\n❌ TEST FAILED WITH ERROR:');
    console.error(err.message);
    process.exit(1);
  }
}

runTests();
