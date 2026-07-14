import { useState, useEffect } from 'react';
import axios from 'axios';
import CodeViewer from './CodeViewer';
import { Calendar, Search, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

export default function HistoryLog({ apiBaseUrl, authToken }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${apiBaseUrl}/api/code/history`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      setHistory(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch history logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [authToken]);

  const toggleExpand = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const filteredHistory = history.filter(item => {
    const query = searchQuery.toLowerCase();
    const promptMatch = item.prompt?.toLowerCase().includes(query);
    const sourceMatch = item.sourceLanguage?.toLowerCase().includes(query);
    const targetMatch = item.targetLanguage?.toLowerCase().includes(query);
    return promptMatch || sourceMatch || targetMatch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Interaction History</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Review, inspect, and export your previous code generation and conversion operations.</p>
        </div>
        <button onClick={fetchHistory} disabled={loading} className="btn btn-secondary" style={{ padding: '8px 16px' }}>
          <RefreshCw size={14} className={loading ? 'spin-anim' : ''} />
          Refresh
        </button>
      </div>

      {/* Search Filter */}
      <div style={{ position: 'relative' }}>
        <Search size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
        <input
          type="text"
          placeholder="Filter by prompt or programming language..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ paddingLeft: '40px' }}
        />
      </div>

      {/* History List */}
      {loading && history.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>Loading history records...</div>
      ) : error ? (
        <div style={{ color: 'var(--color-danger)', textAlign: 'center', padding: '20px' }}>{error}</div>
      ) : filteredHistory.length === 0 ? (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          No records found matching your query.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredHistory.map((item) => {
            const isExpanded = expandedId === item.historyId || expandedId === item._id;
            const itemId = item.historyId || item._id;
            const isConversion = item.sourceLanguage !== '';
            
            return (
              <div key={itemId} className="glass-panel" style={{ overflow: 'hidden' }}>
                {/* Summary Row */}
                <div
                  onClick={() => toggleExpand(itemId)}
                  style={{
                    padding: '16px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    background: isExpanded ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
                    borderBottom: isExpanded ? '1px solid var(--border-color)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: 0 }}>
                    <span className={`badge ${isConversion ? 'badge-cyan' : 'badge-violet'}`} style={{ minWidth: '90px', textAlign: 'center', justifyContent: 'center' }}>
                      {isConversion ? 'Conversion' : 'Generation'}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {item.prompt}
                      </p>
                      <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={12} />
                          {new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {isConversion ? (
                          <span>Languages: {item.sourceLanguage} ➜ {item.targetLanguage}</span>
                        ) : (
                          <span>Language: {item.targetLanguage}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '12px' }}>
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div style={{ padding: '20px', background: 'rgba(0, 0, 0, 0.15)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <strong style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Full Request Prompt:</strong>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', background: 'rgba(0,0,0,0.2)', padding: '10px 14px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', marginTop: '6px' }}>
                        {item.prompt}
                      </p>
                    </div>

                    {isConversion ? (
                      <div className="grid-2col">
                        <div>
                          <label>Original Source Code ({item.sourceLanguage})</label>
                          <div style={{ height: '300px' }}>
                            <CodeViewer code={item.generatedCode} language={item.sourceLanguage} title="original_source" />
                          </div>
                        </div>
                        <div>
                          <label>Converted Code ({item.targetLanguage})</label>
                          <div style={{ height: '300px' }}>
                            <CodeViewer code={item.convertedCode} language={item.targetLanguage} title="converted_output" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label>Generated Code ({item.targetLanguage})</label>
                        <div style={{ height: '350px' }}>
                          <CodeViewer code={item.generatedCode} language={item.targetLanguage} title="generated_output" />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
