import { useState } from 'react';
import axios from 'axios';
import CodeViewer from './CodeViewer';
import { HelpCircle, TrendingUp, RefreshCw, AlertCircle } from 'lucide-react';

const supportedLanguages = ['Python', 'Java', 'C++', 'JavaScript', 'PHP'];

// Simple markdown formatter helper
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

export default function CodeConverter({ apiBaseUrl, authToken }) {
  const [sourceCode, setSourceCode] = useState('');
  const [sourceLang, setSourceLang] = useState('JavaScript');
  const [targetLang, setTargetLang] = useState('Python');
  const [convertedCode, setConvertedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auxiliary functions
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState('');
  
  const [optimizing, setOptimizing] = useState(false);
  const [optimizations, setOptimizations] = useState('');

  const handleConvert = async (e) => {
    e.preventDefault();
    if (!sourceCode.trim()) return setError('Please paste source code to convert.');
    if (sourceLang === targetLang) return setError('Source language and target language must be different.');
    
    setError('');
    setLoading(true);
    setConvertedCode('');
    setExplanation('');
    setOptimizations('');

    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/convert`,
        { sourceCode, sourceLang, targetLang },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setConvertedCode(response.data.code);
    } catch (err) {
      console.error(err);
      setError('Failed to convert code. Please check your syntax and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExplain = async () => {
    if (!convertedCode) return;
    setExplaining(true);
    setExplanation('');
    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/explain`,
        { code: convertedCode },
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
    if (!convertedCode) return;
    setOptimizing(true);
    setOptimizations('');
    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/optimize`,
        { code: convertedCode },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setOptimizations(response.data.suggestions);
      if (response.data.code) {
        setConvertedCode(response.data.code); // replace with optimized code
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
        <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>AI Code Converter</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Convert existing code snippets from one language to another while preserving algorithm logic, libraries, and functionalities.</p>
      </div>

      {error && (
        <div style={{
          display: 'flex',
          gap: '10px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          padding: '12px',
          borderRadius: 'var(--border-radius-sm)',
          color: 'var(--color-danger)',
          fontSize: '0.85rem',
          alignItems: 'center'
        }}>
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Side-by-Side Editors */}
      <div className="grid-2col" style={{ flex: 1, alignItems: 'stretch' }}>
        {/* Source Editor Panel */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: 1 }}>
              <label>Source Language</label>
              <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)}>
                {supportedLanguages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
            <div style={{ paddingSelf: 'flex-end', marginTop: '18px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: '10px' }}
                onClick={() => {
                  const temp = sourceLang;
                  setSourceLang(targetLang);
                  setTargetLang(temp);
                }}
                title="Swap Languages"
              >
                <RefreshCw size={16} />
              </button>
            </div>
            <div style={{ flex: 1 }}>
              <label>Target Language</label>
              <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
                {supportedLanguages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label>Paste Source Code</label>
            <textarea
              value={sourceCode}
              onChange={(e) => setSourceCode(e.target.value)}
              placeholder={`Paste your ${sourceLang} code here...`}
              className="code-textarea"
              style={{ flex: 1, minHeight: '300px' }}
            />
          </div>

          <button onClick={handleConvert} disabled={loading} className="btn btn-primary" style={{ width: '100%' }}>
            {loading ? 'Converting...' : 'Convert Code'}
          </button>
        </div>

        {/* Target Viewer Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
          {convertedCode ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
              <div style={{ flex: 1 }}>
                <CodeViewer code={convertedCode} language={targetLang} title={`converted_${targetLang.toLowerCase()}`} />
              </div>
              
              {/* Extra Operations */}
              <div className="glass-panel" style={{ padding: '16px', display: 'flex', gap: '12px' }}>
                <button onClick={handleExplain} disabled={explaining} className="btn btn-secondary" style={{ flex: 1, fontSize: '0.85rem' }}>
                  <HelpCircle size={14} />
                  {explaining ? 'Analyzing...' : 'Explain Conversion'}
                </button>
                <button onClick={handleOptimize} disabled={optimizing} className="btn btn-secondary" style={{ flex: 1, fontSize: '0.85rem' }}>
                  <TrendingUp size={14} />
                  {optimizing ? 'Analyzing...' : 'Optimize Converted Code'}
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', textAlign: 'center', borderStyle: 'dashed' }}>
              <AlertCircle size={36} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Converted Code</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px' }}>Your translated code will appear here after clicking "Convert Code".</p>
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
