import './Header.css'

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-logo">
          <div className="logo-icon">P</div>
          <div className="logo-text">
            <span className="logo-name">PayFlow</span>
            <span className="logo-tagline">Payment Processing</span>
          </div>
        </div>
        <div className="header-actions">
          <div className="header-user">
            <div className="user-avatar">JD</div>
            <span className="user-name">James Dickson</span>
          </div>
        </div>
      </div>
    </header>
  )
}

