import { Terminal, Code2, ShieldAlert, History, MessageSquare, LogOut, Cpu, Database, User } from 'lucide-react';

export default function Dashboard({
  user,
  activeTab,
  setActiveTab,
  onLogout,
  status,
  onOpenFeedback,
  children
}) {
  const isMockMode = status.aiProvider === 'mock';
  const isDbFallback = status.databaseFallback === true;

  const menuItems = [
    { id: 'generate', label: 'Code Generator', icon: <Terminal size={18} /> },
    { id: 'convert', label: 'Code Converter', icon: <Code2 size={18} /> },
    { id: 'debug', label: 'Error Debugger', icon: <ShieldAlert size={18} /> },
    { id: 'history', label: 'Saved History', icon: <History size={18} /> }
  ];

  return (
    <div className="app-container">
      {/* Sidebar navigation */}
      <aside style={{
        width: '280px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px', paddingLeft: '8px' }}>
            <div style={{
              background: 'var(--color-primary)',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 12px var(--color-primary-glow)'
            }}>
              <Terminal size={18} color="#fff" />
            </div>
            <span style={{ fontWeight: '800', fontSize: '1.2rem', background: 'linear-gradient(90deg, #fff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Code Wizard
            </span>
          </div>

          {/* Menu links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`tab-btn ${activeTab === item.id ? 'active' : ''}`}
                style={{
                  width: '100%',
                  justifyContent: 'flex-start',
                  borderRadius: 'var(--border-radius-sm)',
                  padding: '12px 16px',
                  background: activeTab === item.id ? 'rgba(139, 92, 246, 0.08)' : 'transparent',
                  borderBottom: 'none'
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Info widgets & Footer info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Diagnostic Widget */}
          <div className="glass-panel" style={{ padding: '14px', borderRadius: 'var(--border-radius-sm)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <Cpu size={14} style={{ color: isMockMode ? 'var(--color-warning)' : 'var(--color-success)' }} />
              <span>AI Provider:</span>
              <span className={`badge ${isMockMode ? 'badge-amber' : 'badge-green'}`} style={{ fontSize: '0.7rem' }}>
                {status.aiProvider}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <Database size={14} style={{ color: isDbFallback ? 'var(--color-warning)' : 'var(--color-success)' }} />
              <span>Database:</span>
              <span className={`badge ${isDbFallback ? 'badge-amber' : 'badge-green'}`} style={{ fontSize: '0.7rem' }}>
                {isDbFallback ? 'Local JSON' : 'MongoDB'}
              </span>
            </div>
          </div>

          {/* User widget */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 8px',
            borderTop: '1px solid var(--border-color)'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--color-primary-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--color-primary)'
            }}>
              <User size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: '600', fontSize: '0.85rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                {user.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                {user.email}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button onClick={onOpenFeedback} className="btn btn-secondary" style={{ width: '100%', fontSize: '0.85rem', padding: '8px 16px' }}>
              <MessageSquare size={14} />
              Submit Feedback
            </button>
            <button onClick={onLogout} className="btn btn-danger" style={{ width: '100%', fontSize: '0.85rem', padding: '8px 16px' }}>
              <LogOut size={14} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace content */}
      <main style={{
        flex: 1,
        padding: '40px',
        height: '100vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Mock mode banner warning */}
        {isMockMode && (
          <div className="status-banner mock">
            <span>
              ℹ️ Running in <strong>Mock AI Mode</strong>. Operations use local template assets. To enable live Gemini models, set your <code>GEMINI_API_KEY</code> in the backend <code>.env</code>.
            </span>
          </div>
        )}

        {/* Database fallback warning */}
        {isDbFallback && (
          <div className="status-banner mock" style={{ background: 'rgba(6, 182, 212, 0.1)', borderColor: 'rgba(6, 182, 212, 0.2)', color: 'var(--color-secondary)' }}>
            <span>
              🗄️ MongoDB is offline. User logs, settings, and conversion history are temporarily saving to <code>backend/data/local_db.json</code>.
            </span>
          </div>
        )}

        {/* Main active Tab screen */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>
      </main>
    </div>
  );
}
