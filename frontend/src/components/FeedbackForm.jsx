import { useState } from 'react';
import axios from 'axios';
import { Star, Send, X, CheckCircle } from 'lucide-react';

export default function FeedbackForm({ apiBaseUrl, authToken, onClose }) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post(
        `${apiBaseUrl}/api/code/feedback`,
        { rating, comments },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      setError('Failed to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 1100 }}>
      <div className="glass-panel modal-content" style={{ position: 'relative', borderTop: '4px solid var(--color-secondary)' }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <X size={18} />
        </button>

        {success ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '50px',
              height: '50px',
              background: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '50%',
              color: 'var(--color-success)',
              marginBottom: '16px'
            }}>
              <CheckCircle size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Thank You!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your feedback has been successfully submitted to the AI developer team.</p>
          </div>
        ) : (
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Submit System Feedback</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
              We'd love to know your experience. Rate the quality of AI generations and code translations.
            </p>

            {error && <p style={{ color: 'var(--color-danger)', fontSize: '0.85rem', marginBottom: '12px' }}>⚠️ {error}</p>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Star Rating Select */}
              <div>
                <label>System Rating</label>
                <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '2px'
                      }}
                    >
                      <Star
                        size={28}
                        style={{
                          fill: star <= (hover || rating) ? 'var(--color-warning)' : 'none',
                          color: star <= (hover || rating) ? 'var(--color-warning)' : 'var(--text-muted)',
                          transition: 'all var(--transition-fast)'
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comments */}
              <div>
                <label>Review comments (optional)</label>
                <textarea
                  placeholder="Tell us what you liked, or where the AI code outputs can be optimized..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  style={{ minHeight: '100px', fontSize: '0.9rem', lineHeight: '1.5' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
                  <Send size={14} />
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
