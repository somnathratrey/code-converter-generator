import { useState } from 'react';
import axios from 'axios';
import CodeViewer from './CodeViewer';
import { ShieldAlert, CheckCircle, Info, RefreshCw } from 'lucide-react';

export default function CodeDebugger({ apiBaseUrl, authToken }) {
  const [code, setCode] = useState('');
  const [correctedCode, setCorrectedCode] = useState('');
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);

  const handleDebug = async (e) => {
    e.preventDefault();
    if (!code.trim()) return setError('Please paste code to debug.');

    setError('');
    setLoading(true);
    setCorrectedCode('');
    setIssues([]);
    setHasRun(false);

    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/code/debug`,
        { code },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setIssues(response.data.issues || []);
      setCorrectedCode(response.data.correctedCode || '');
      setHasRun(true);
    } catch (err) {
      console.error(err);
      setError('Failed to execute debugger. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
      <div>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>AI Error Detector & Debugger</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Paste code that contains logic bugs, syntax violations, or lint issues. The AI will audit the program, map issues, and output fixed code.</p>
      </div>

      <div className="grid-2col" style={{ flex: 1, alignItems: 'stretch' }}>
        {/* Editor Box */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label>Paste Buggy Code</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here with syntax or logical errors..."
              className="code-textarea"
              style={{ flex: 1, minHeight: '300px' }}
            />
          </div>

          {error && <p style={{ color: 'var(--color-danger)', fontSize: '0.85rem' }}>⚠️ {error}</p>}

          <button onClick={handleDebug} disabled={loading} className="btn btn-primary" style={{ width: '100%' }}>
            <ShieldAlert size={16} />
            {loading ? 'Debugging...' : 'Audit & Debug Code'}
          </button>
        </div>

        {/* Results Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
          {hasRun ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              {/* Issues List */}
              <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid var(--color-warning)' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--color-warning)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <RefreshCw size={16} />
                  Found Issues ({issues.length})
                </h3>

                {issues.length === 0 ? (
                  <div style={{ display: 'flex', gap: '10px', color: 'var(--color-success)', alignItems: 'center' }}>
                    <CheckCircle size={16} />
                    <span style={{ fontSize: '0.9rem' }}>No issues found! The code appears clean.</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '180px', overflowY: 'auto' }}>
                    {issues.map((issue, idx) => (
                      <div key={idx} style={{
                        padding: '10px',
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--border-radius-sm)',
                        fontSize: '0.85rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span className={`badge ${
                            (issue.type || '').includes('Syntax') ? 'badge-amber' : 'badge-cyan'
                          }`}>{issue.type || 'Issue'}</span>
                          <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>Line: {issue.line}</span>
                        </div>
                        <p style={{ margin: '4px 0', color: 'var(--text-primary)' }}><strong>Error:</strong> {issue.description}</p>
                        <p style={{ margin: '2px 0 0 0', color: 'var(--color-success)' }}><strong>Fix:</strong> {issue.fix}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Corrected Code */}
              <div style={{ flex: 1 }}>
                <CodeViewer code={correctedCode} language="JavaScript" title="debugged_code" />
              </div>
            </div>
          ) : (
            <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', textAlign: 'center', borderStyle: 'dashed' }}>
              <Info size={36} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Correction Output</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px' }}>Submit your code to see detailed analysis, bugs found, and the clean executable file here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
