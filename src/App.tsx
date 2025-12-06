import { useState, useEffect } from 'react'
import { UiPath } from '@uipath/uipath-typescript'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import KPICards from './components/KPICards'
import ProcessInstancesList from './components/ProcessInstancesList'
import ConfigModal from './components/ConfigModal'

interface Config {
  processKey: string
  folderId: string
}

function App() {
  const [sdk, setSdk] = useState<UiPath | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false)
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true)
  const [config, setConfig] = useState<Config>(() => {
    const saved = localStorage.getItem('uipath-config')
    return saved ? JSON.parse(saved) : { processKey: '', folderId: '' }
  })

  useEffect(() => {
    const initSDK = async () => {
      const baseUrl = import.meta.env.VITE_UIPATH_BASE_URL || 'https://cloud.uipath.com'
      const orgName = import.meta.env.VITE_UIPATH_ORG_NAME || ''
      const tenantName = import.meta.env.VITE_UIPATH_TENANT_NAME || ''
      const clientId = import.meta.env.VITE_UIPATH_CLIENT_ID || ''
      const redirectUri = import.meta.env.VITE_UIPATH_REDIRECT_URI || window.location.origin
      const scope = import.meta.env.VITE_UIPATH_SCOPE || 'OR.Maestro OR.Orchestrator'

      if (!orgName || !tenantName || !clientId) {
        console.warn('UiPath environment variables not set. Please configure them.')
        return
      }

      const uipathSDK = new UiPath({
        baseUrl,
        orgName,
        tenantName,
        clientId,
        redirectUri,
        scope
      })

      try {
        await uipathSDK.initialize()
        setSdk(uipathSDK)
        setIsInitialized(true)
        console.log('UiPath SDK initialized successfully')
      } catch (error) {
        console.error('Failed to initialize UiPath SDK:', error)
      }
    }

    initSDK()
  }, [])

  const handleConfigSave = (newConfig: Config) => {
    setConfig(newConfig)
    localStorage.setItem('uipath-config', JSON.stringify(newConfig))
    setIsConfigModalOpen(false)
  }

  return (
    <div className="app">
      <Header />
      <Sidebar isExpanded={isSidebarExpanded} onToggle={() => setIsSidebarExpanded(!isSidebarExpanded)} />

      <main className={`app-main ${isSidebarExpanded ? 'sidebar-expanded' : 'sidebar-collapsed'}`}>
        <div className="main-content">
          <h1 className="page-title">Merchant Onboarding Dashboard</h1>
          <KPICards />
          <ProcessInstancesList sdk={sdk} isInitialized={isInitialized} config={config} />
        </div>
      </main>

      <button 
        className="config-button"
        onClick={() => setIsConfigModalOpen(true)}
        aria-label="Open configuration"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243m-4.242 0L5.636 17.364m12.728 0l-4.243-4.243m-4.242 0L5.636 6.636"></path>
        </svg>
      </button>

      <ConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        onSave={handleConfigSave}
        initialConfig={config}
      />
    </div>
  )
}

export default App
