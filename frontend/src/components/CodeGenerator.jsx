import { useState } from 'react';
import axios from 'axios';
import CodeViewer from './CodeViewer';
import { Sparkles, HelpCircle, TrendingUp, Info } from 'lucide-react';

const supportedLanguages = ['Python', 'Java', 'C++', 'JavaScript', 'PHP'];

// Simple markdown formatter helper to show LLM text output nicely
function formatMarkdown(text) {
  if (!text) return null;
  return text.split('\n').map((line, idx) => {
    let cleanLine = line.trim();
    if (cleanLine.startsWith('###')) {
      return <h4 key={idx} style={{ color: 'var(--color-secondary)', marginTop: '16px', marginBottom: '8px' }}>{cleanLine.replace('###', '')}</h4>;
    }
    if (cleanLine.startsWith('##')) {
      return <h3 key={idx} style={{ color: 'var(--color-primary)', marginTop: '20px', marginBottom: '10px' }}>{cleanLine.replace('##', '')}</h3>;
    }
    if (cleanLine.startsWith('* **') || cleanLine.startsWith('- **')) {
      const match = cleanLine.match(/[*-]\s+\*\*(.*?)\*\*:(.*)/);
      if (match) {
        return (
          <p key={idx} style={{ margin: '6px 0 6px 12px' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{match[1]}:</strong>
            <span style={{ color: 'var(--text-secondary)' }}>{match[2]}</span>
          </p>
        );
      }
    }
    if (cleanLine.startsWith('*') || cleanLine.startsWith('-')) {
      return <li key={idx} style={{ marginLeft: '20px', margin: '4px 0', color: 'var(--text-secondary)' }}>{cleanLine.replace(/^[*-]\s+/, '')}</li>;
    }
    if (cleanLine.match(/^\d+\./)) {
      return <li key={idx} style={{ marginLeft: '20px', margin: '4px 0', color: 'var(--text-secondary)', listStyleType: 'decimal' }}>{cleanLine.replace(/^\d+\.\s+/, '')}</li>;
    }
    return <p key={idx} style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>{line}</p>;
  });
}

export default function CodeGenerator({ apiBaseUrl, authToken }) {
  const [prompt, setPrompt] = useState('');
  const [language, setLanguage] = useState('Python');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auxiliary functions
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState('');
  
  const [optimizing, setOptimizing] = useState(false);
  const [optimizations, setOptimizations] = useState('');

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return setError('Please enter a prompt.');
    
    setError('');
    setLoading(true);
    setCode('');
    setExplanation('');
    setOptimizations('');

    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/generate`,
        { prompt, language },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setCode(response.data.code);
    } catch (err) {
      console.error(err);
      setError('Failed to generate code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExplain = async () => {
    if (!code) return;
    setExplaining(true);
    setExplanation('');
    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/explain`,
        { code },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setExplanation(response.data.explanation);
    } catch (err) {
      console.error(err);
      setExplanation('Failed to generate explanation.');
    } finally {
      setExplaining(false);
    }
  };

  const handleOptimize = async () => {
    if (!code) return;
    setOptimizing(true);
    setOptimizations('');
    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/optimize`,
        { code },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setOptimizations(response.data.suggestions);
      if (response.data.code) {
        setCode(response.data.code); // replace with optimized code
      }
    } catch (err) {
      console.error(err);
      setOptimizations('Failed to analyze optimizations.');
    } finally {
      setOptimizing(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
      <div>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>AI Code Generator</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Describe your function or algorithm in plain English, and the model will generate the executable source code.</p>
      </div>

      <div className="grid-2col" style={{ flex: 1, alignItems: 'start' }}>
        {/* Input Form Panel */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label>Target Programming Language</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                {supportedLanguages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>

            <div>
              <label>What code should the AI write?</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Write a function that takes a list of numbers and returns a new list sorted in ascending order using Bubble Sort..."
                style={{ minHeight: '150px', lineHeight: '1.5' }}
              />
            </div>

            {error && <p style={{ color: 'var(--color-danger)', fontSize: '0.85rem' }}>⚠️ {error}</p>}

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%' }}>
              <Sparkles size={16} />
              {loading ? 'Generating...' : 'Generate Code'}
            </button>
          </form>

          {/* Action options when code exists */}
          {code && (
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Analysis Tools</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button onClick={handleExplain} disabled={explaining} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
                  <HelpCircle size={14} />
                  {explaining ? 'Analyzing...' : 'Explain Code'}
                </button>
                <button onClick={handleOptimize} disabled={optimizing} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
                  <TrendingUp size={14} />
                  {optimizing ? 'Analyzing...' : 'Optimize Code'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Output Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', minHeight: '400px' }}>
          {code ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <CodeViewer code={code} language={language} title={`generated_${language.toLowerCase()}.${language === 'C++' ? 'cpp' : language.toLowerCase() === 'javascript' ? 'js' : language.toLowerCase()}`} />
            </div>
          ) : (
            <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', textAlign: 'center', borderStyle: 'dashed' }}>
              <Info size={36} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Ready for Generation</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px' }}>Enter your requirements and click "Generate Code" to view the AI output here.</p>
            </div>
          )}
        </div>
      </div>

      {/* Side-by-Side Analysis Outputs */}
      {(explanation || optimizations) && (
        <div className="grid-2col">
          {explanation && (
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
                <HelpCircle size={18} />
                Line-by-Line Explanation
              </h3>
              <div style={{ maxHeight: '400px', overflowY: 'auto', fontSize: '0.9rem' }}>
                {formatMarkdown(explanation)}
              </div>
            </div>
          )}

          {optimizations && (
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-success)' }}>
                <TrendingUp size={18} />
                Optimization Recommendations
              </h3>
              <div style={{ maxHeight: '400px', overflowY: 'auto', fontSize: '0.9rem' }}>
                {formatMarkdown(optimizations)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
