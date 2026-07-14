const { GoogleGenerativeAI } = require('@google/generative-ai');
const OpenAI = require('openai');
const mockLLMService = require('./mockLLMService');

let aiProvider = 'mock'; // 'gemini' | 'openai' | 'mock'
let geminiModel = null;
let openaiClient = null;

// Initialize clients if keys are present
if (process.env.GEMINI_API_KEY) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    geminiModel = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    aiProvider = 'gemini';
    console.log('AI Services: Google Gemini API client initialized.');
  } catch (err) {
    console.error('AI Services: Failed to initialize Gemini API client:', err.message);
  }
} else if (process.env.OPENAI_API_KEY) {
  try {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    aiProvider = 'openai';
    console.log('AI Services: OpenAI API client initialized.');
  } catch (err) {
    console.error('AI Services: Failed to initialize OpenAI API client:', err.message);
  }
} else {
  console.log('AI Services: No API keys configured. Using Mock LLM Service.');
}

// Helper to call Gemini Model
async function callGemini(systemInstruction, userPrompt) {
  const prompt = `${systemInstruction}\n\nUser Input:\n${userPrompt}`;
  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

// Helper to call OpenAI Model
async function callOpenAI(systemInstruction, userPrompt) {
  const response = await openaiClient.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemInstruction },
      { role: 'user', content: userPrompt }
    ],
    temperature: 0.2
  });
  return response.choices[0].message.content;
}

const llmService = {
  getProvider: () => aiProvider,

  generateCode: async (prompt, language) => {
    if (aiProvider === 'mock') {
      return await mockLLMService.generateCode(prompt, language);
    }

    const systemInstruction = `You are an expert software engineer. Generate high-quality, executable ${language} code based on the user's requirements. Return ONLY the code in a standard markdown code block. Do not write explanations outside the code block.`;
    const userPrompt = `Generate ${language} code for: ${prompt}`;

    try {
      let resultText = '';
      if (aiProvider === 'gemini') {
        resultText = await callGemini(systemInstruction, userPrompt);
      } else if (aiProvider === 'openai') {
        resultText = await callOpenAI(systemInstruction, userPrompt);
      }

      // Extract code block if AI wrapped it
      let code = resultText;
      const codeBlockRegex = /```[\w+-]*\n([\s\S]*?)```/;
      const match = code.match(codeBlockRegex);
      if (match) {
        code = match[1];
      }

      return { code: code.trim(), message: `Generated code using ${aiProvider}` };
    } catch (err) {
      console.error(`AI generate error: ${err.message}. Falling back to mock service.`);
      return await mockLLMService.generateCode(prompt, language);
    }
  },

  convertCode: async (sourceCode, sourceLang, targetLang) => {
    if (aiProvider === 'mock') {
      return await mockLLMService.convertCode(sourceCode, sourceLang, targetLang);
    }

    const systemInstruction = `You are an expert polyglot programmer. Convert the provided code from ${sourceLang} to ${targetLang}. Preserve all functions, algorithm logic, and variable names. Return ONLY the converted code inside a standard markdown code block. Do not write explanation text.`;
    const userPrompt = `Source Language: ${sourceLang}\nTarget Language: ${targetLang}\n\nSource Code:\n${sourceCode}`;

    try {
      let resultText = '';
      if (aiProvider === 'gemini') {
        resultText = await callGemini(systemInstruction, userPrompt);
      } else if (aiProvider === 'openai') {
        resultText = await callOpenAI(systemInstruction, userPrompt);
      }

      let code = resultText;
      const codeBlockRegex = /```[\w+-]*\n([\s\S]*?)```/;
      const match = code.match(codeBlockRegex);
      if (match) {
        code = match[1];
      }

      return { code: code.trim(), message: `Converted code using ${aiProvider}` };
    } catch (err) {
      console.error(`AI convert error: ${err.message}. Falling back to mock service.`);
      return await mockLLMService.convertCode(sourceCode, sourceLang, targetLang);
    }
  },

  explainCode: async (code) => {
    if (aiProvider === 'mock') {
      return await mockLLMService.explainCode(code);
    }

    const systemInstruction = `You are a technical code reviewer. Provide a clear, step-by-step or line-by-line explanation of the code provided. Focus on the core logic, algorithms, and key segments. Format your response in markdown.`;
    
    try {
      if (aiProvider === 'gemini') {
        return await callGemini(systemInstruction, code);
      } else if (aiProvider === 'openai') {
        return await callOpenAI(systemInstruction, code);
      }
    } catch (err) {
      console.error(`AI explain error: ${err.message}. Falling back to mock service.`);
      return await mockLLMService.explainCode(code);
    }
  },

  optimizeCode: async (code) => {
    if (aiProvider === 'mock') {
      return await mockLLMService.optimizeCode(code);
    }

    const systemInstruction = `You are a performance optimization expert. Analyze the code and suggest enhancements for time complexity, space complexity, security, and cleanliness. Provide:
1. A markdown list of key recommendations.
2. The optimized code itself inside a single markdown code block (labeled with the language).`;

    try {
      let resultText = '';
      if (aiProvider === 'gemini') {
        resultText = await callGemini(systemInstruction, code);
      } else if (aiProvider === 'openai') {
        resultText = await callOpenAI(systemInstruction, code);
      }

      // Separate recommendations from code block
      let suggestions = resultText;
      let optimizedCode = code;
      const codeBlockRegex = /```[\w+-]*\n([\s\S]*?)```/;
      const match = resultText.match(codeBlockRegex);
      
      if (match) {
        optimizedCode = match[1].trim();
        suggestions = resultText.replace(match[0], '').trim();
      }

      return {
        suggestions,
        code: optimizedCode
      };
    } catch (err) {
      console.error(`AI optimize error: ${err.message}. Falling back to mock service.`);
      return await mockLLMService.optimizeCode(code);
    }
  },

  debugCode: async (code) => {
    if (aiProvider === 'mock') {
      return await mockLLMService.debugCode(code);
    }

    const systemInstruction = `You are a compiler and debugging tool. Detect any syntax, compilation, style, or logical errors in the provided code. Provide your analysis in a structured JSON string. Do not include markdown code block characters around the JSON itself. The JSON must have the following keys:
{
  "issues": [
    {
      "type": "Syntax Error | Logical Bug | Style Warning",
      "line": "approximate line number or description",
      "description": "what the problem is",
      "fix": "how to resolve it"
    }
  ],
  "correctedCode": "the full corrected program code"
}`;

    try {
      let resultText = '';
      if (aiProvider === 'gemini') {
        resultText = await callGemini(systemInstruction, code);
      } else if (aiProvider === 'openai') {
        resultText = await callOpenAI(systemInstruction, code);
      }

      // Cleanup JSON in case AI wrapped it in markdown json block
      let cleanJson = resultText.trim();
      if (cleanJson.startsWith('```')) {
        cleanJson = cleanJson.replace(/^```json\n|```$/g, '');
      }
      
      const parsed = JSON.parse(cleanJson);
      return {
        issues: parsed.issues || [],
        correctedCode: parsed.correctedCode || code
      };
    } catch (err) {
      console.error(`AI debug error: ${err.message}. Falling back to mock service.`);
      return await mockLLMService.debugCode(code);
    }
  }
};

module.exports = llmService;
