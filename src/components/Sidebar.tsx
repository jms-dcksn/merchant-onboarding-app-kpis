import './Sidebar.css'

interface SidebarProps {
  isExpanded: boolean
  onToggle: () => void
}

export default function Sidebar({ isExpanded, onToggle }: SidebarProps) {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
    { icon: '👥', label: 'Merchants', active: false },
    { icon: '📋', label: 'Applications', active: false },
    { icon: '💰', label: 'Transactions', active: false },
    { icon: '📈', label: 'Analytics', active: false },
    { icon: '⚙️', label: 'Settings', active: false },
    { icon: '🔔', label: 'Notifications', active: false },
    { icon: '📚', label: 'Documentation', active: false },
  ]

  return (
    <aside className={`sidebar ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {isExpanded ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>
      
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a 
                href="#" 
                className={`sidebar-item ${item.active ? 'active' : ''}`}
                onClick={(e) => e.preventDefault()}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {isExpanded && <span className="sidebar-label">{item.label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

