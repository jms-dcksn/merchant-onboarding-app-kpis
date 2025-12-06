import { useState, useEffect } from 'react'
import './ConfigModal.css'

interface Config {
  processKey: string
  folderId: string
}

interface ConfigModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (config: Config) => void
  initialConfig: Config
}

export default function ConfigModal({ isOpen, onClose, onSave, initialConfig }: ConfigModalProps) {
  const [processKey, setProcessKey] = useState(initialConfig.processKey)
  const [folderId, setFolderId] = useState(initialConfig.folderId)

  useEffect(() => {
    if (isOpen) {
      setProcessKey(initialConfig.processKey)
      setFolderId(initialConfig.folderId)
    }
  }, [isOpen, initialConfig])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ processKey, folderId })
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Configuration</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="processKey">Process Key</label>
            <input
              id="processKey"
              type="text"
              value={processKey}
              onChange={(e) => setProcessKey(e.target.value)}
              placeholder="Enter process key"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="folderId">Folder ID</label>
            <input
              id="folderId"
              type="text"
              value={folderId}
              onChange={(e) => setFolderId(e.target.value)}
              placeholder="Enter folder ID"
              required
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

