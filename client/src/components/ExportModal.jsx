import { useState, useEffect } from 'react';
import './ExportModal.css';
import {
  getCodeTemplate,
  copyToClipboard,
  exportToFile,
  getSupportedLanguages,
} from '../utils/codeExport';

/**
 * ExportModal - Code export modal with language selection and syntax highlighting
 * @param {object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {function} props.onClose - Close handler
 * @param {string} props.algorithmId - Current algorithm identifier
 * @param {string} props.algorithmName - Display name of algorithm
 */
export default function ExportModal({ isOpen, onClose, algorithmId, algorithmName }) {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const languages = getSupportedLanguages();

  // Load template when language changes
  useEffect(() => {
    if (isOpen && algorithmId) {
      loadTemplate();
    }
  }, [isOpen, algorithmId, selectedLanguage]);

  // Handle ESC key to close modal
  useEffect(() => {
    if (isOpen) {
      const handleEsc = (e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [isOpen, onClose]);

  async function loadTemplate() {
    setLoading(true);
    try {
      const template = await getCodeTemplate(algorithmId, selectedLanguage);
      setCode(template);
    } catch (error) {
      console.error('Error loading template:', error);
      setCode('// Error loading template. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    const success = await copyToClipboard(code);
    if (success) {
      showSuccessNotification('Code copied to clipboard!');
    } else {
      showSuccessNotification('Failed to copy. Please try again.', true);
    }
  }

  function handleDownload() {
    const filename = algorithmId || 'algorithm';
    const success = exportToFile(code, filename, selectedLanguage);
    if (success) {
      showSuccessNotification('File downloaded successfully!');
    } else {
      showSuccessNotification('Failed to download. Please try again.', true);
    }
  }

  function showSuccessNotification(message, isError = false) {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  }

  if (!isOpen) return null;

  return (
    <>
      <div className="export-modal-overlay" onClick={onClose}>
        <div className="export-modal" onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className="export-modal-header">
            <h2>Export Code: {algorithmName || 'Algorithm'}</h2>
            <button
              className="export-modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              ×
            </button>
          </div>

          {/* Body */}
          <div className="export-modal-body">
            {/* Language Tabs */}
            <div className="language-tabs" role="tablist">
              {languages.map((lang) => (
                <button
                  key={lang.key}
                  className={`language-tab ${
                    selectedLanguage === lang.key ? 'active' : ''
                  }`}
                  onClick={() => setSelectedLanguage(lang.key)}
                  role="tab"
                  aria-selected={selectedLanguage === lang.key}
                >
                  {lang.name}
                </button>
              ))}
            </div>

            {/* Code Preview */}
            <div className="code-preview-wrapper">
              {loading ? (
                <div className="code-loading">
                  <div className="code-loading-spinner" />
                  <span>Loading template...</span>
                </div>
              ) : (
                <pre className="code-preview">
                  <code>{code}</code>
                </pre>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="export-modal-actions">
            <button
              className="export-btn export-btn-secondary"
              onClick={handleCopy}
              disabled={loading || !code}
            >
              <span>📋</span>
              Copy to Clipboard
            </button>
            <button
              className="export-btn export-btn-primary"
              onClick={handleDownload}
              disabled={loading || !code}
            >
              <span>⬇️</span>
              Download File
            </button>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="export-success">
          <span className="export-success-icon">✓</span>
          <span>{successMessage}</span>
        </div>
      )}
    </>
  );
}
