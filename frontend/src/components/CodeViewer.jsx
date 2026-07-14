import { useEffect, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-php';
import { Clipboard, Check, Download } from 'lucide-react';

function mapLanguage(lang) {
  if (!lang) return 'javascript';
  const l = lang.toLowerCase();
  if (l === 'c++' || l === 'cpp') return 'cpp';
  if (l === 'python' || l === 'py') return 'python';
  if (l === 'javascript' || l === 'js') return 'javascript';
  if (l === 'java') return 'java';
  if (l === 'php') return 'php';
  return 'javascript';
}

function getFileExtension(lang) {
  const l = lang.toLowerCase();
  if (l === 'c++' || l === 'cpp') return 'cpp';
  if (l === 'python' || l === 'py') return 'py';
  if (l === 'javascript' || l === 'js') return 'js';
  if (l === 'java') return 'java';
  if (l === 'php') return 'php';
  return 'txt';
}

export default function CodeViewer({ code, language, title }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = getFileExtension(language);
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `code_wizard_export.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!code) return null;

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}>
      {/* Code Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 18px',
        background: 'rgba(0, 0, 0, 0.3)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge badge-violet">{language}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            {title || `code_wizard_export.${getFileExtension(language)}`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={handleCopy} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} title="Copy Code">
            {copied ? <Check size={14} style={{ color: 'var(--color-success)' }} /> : <Clipboard size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button onClick={handleDownload} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} title="Download File">
            <Download size={14} />
            Download
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div style={{ flex: 1, overflow: 'auto', padding: '0px', position: 'relative' }}>
        <pre className={`language-${mapLanguage(language)}`} style={{ margin: 0, height: '100%', minHeight: '200px' }}>
          <code className={`language-${mapLanguage(language)}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}
