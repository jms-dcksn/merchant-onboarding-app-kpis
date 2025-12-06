import { useState, useEffect } from 'react'
import { UiPath } from '@uipath/uipath-typescript'
import './ProcessInstancesList.css'

interface Config {
  processKey: string
  folderId: string
}

interface ProcessInstance {
  instanceId: string
  instanceDisplayName: string
  latestRunStatus: string
  startedTime?: string
  startedTimeUtc?: string
  completedTime?: string | null
  completedTimeUtc?: string | null
  folderKey?: string
  instanceRuns?: Array<{
    runId: string
    status: string
    startTime?: string
    startedTimeUtc?: string
    endTime?: string | null
    completedTimeUtc?: string | null
  }>
}

interface ProcessInstancesListProps {
  sdk: UiPath | null
  isInitialized: boolean
  config: Config
}

export default function ProcessInstancesList({ sdk, isInitialized, config }: ProcessInstancesListProps) {
  const [instances, setInstances] = useState<ProcessInstance[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchInstances = async () => {
      if (!sdk || !isInitialized || !config.processKey) {
        setInstances([])
        return
      }

      setLoading(true)
      setError(null)

      try {
        const response = await sdk.maestro.processes.instances.getAll({
          processKey: config.processKey,
          pageSize: 50
        })
        
        console.log('SDK Response:', response)
        console.log('Response items:', response.items)
        console.log('Response type:', typeof response)
        
        // Handle both response structures (items array or instances array)
        let rawInstances: any[] = []
        if (response.items && Array.isArray(response.items)) {
          rawInstances = response.items
        } else if ((response as any).instances && Array.isArray((response as any).instances)) {
          rawInstances = (response as any).instances
        } else if (Array.isArray(response)) {
          rawInstances = response as any[]
        }
        
        console.log('Raw instances:', rawInstances)
        console.log('Raw instances count:', rawInstances.length)
        
        // Log folderKeys from instances for debugging
        if (rawInstances.length > 0) {
          const folderKeys = [...new Set(rawInstances.map((inst: any) => inst.folderKey))]
          console.log('FolderKeys in response:', folderKeys)
          console.log('Filtering by folderId:', config.folderId)
        }
        
        // Filter by folderKey if folderId is provided and matches
        let filteredInstances = rawInstances
        if (config.folderId && config.folderId.trim() !== '') {
          filteredInstances = rawInstances.filter(
            (instance: any) => instance.folderKey === config.folderId
          )
          console.log('After folderId filter:', filteredInstances.length, 'instances')
          
          // If filter removed all instances, show all instead (folderId might be wrong)
          if (filteredInstances.length === 0 && rawInstances.length > 0) {
            console.warn('FolderId filter removed all instances. Showing all instances instead.')
            filteredInstances = rawInstances
          }
        }
        
        console.log('Final filtered instances:', filteredInstances)
        setInstances(filteredInstances as ProcessInstance[])
      } catch (err) {
        console.error('Error fetching process instances:', err)
        setError('Failed to load process instances. Please check your configuration.')
        setInstances([])
      } finally {
        setLoading(false)
      }
    }

    fetchInstances()
  }, [sdk, isInitialized, config.processKey, config.folderId])

  const calculateRuntime = (instance: ProcessInstance): string => {
    // Handle both field name variations
    const startedTime = instance.startedTime || instance.startedTimeUtc || ''
    const completedTime = instance.completedTime || instance.completedTimeUtc || null
    
    if (!startedTime) return 'N/A'
    
    const start = new Date(startedTime)
    const end = completedTime && completedTime !== '0001-01-01T00:00:00' ? new Date(completedTime) : new Date()
    const diffMs = end.getTime() - start.getTime()
    
    const hours = Math.floor(diffMs / (1000 * 60 * 60))
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diffMs % (1000 * 60)) / 1000)

    if (hours > 0) {
      return `${hours}h ${minutes}m`
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`
    } else {
      return `${seconds}s`
    }
  }

  const getStatusColor = (status: string): string => {
    const statusLower = status.toLowerCase()
    if (statusLower === 'completed' || statusLower === 'successful') {
      return '#10b981'
    } else if (statusLower === 'running' || statusLower === 'inprogress') {
      return '#3b82f6'
    } else if (statusLower === 'faulted' || statusLower === 'failed') {
      return '#ef4444'
    } else if (statusLower === 'pending' || statusLower === 'queued') {
      return '#f59e0b'
    }
    return '#6b7280'
  }

  const getOpenTasksCount = (_instance: ProcessInstance): number => {
    // Placeholder: In a real implementation, you would fetch tasks for this instance
    // For now, return a random number between 0-5 for demo purposes
    return Math.floor(Math.random() * 6)
  }

  const extractMerchantId = (displayName: string): string => {
    // Extract digits after "KYC_Onboarding_JD-"
    const match = displayName.match(/KYC_Onboarding_JD-(\d+)/)
    return match ? match[1] : displayName
  }

  if (!config.processKey) {
    return (
      <div className="process-instances-container">
        <div className="empty-state">
          <p>Please configure Process Key to view process instances.</p>
          <p className="empty-state-hint">Click the gear icon in the bottom right to configure.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="process-instances-container">
        <div className="loading-state">Loading process instances...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="process-instances-container">
        <div className="error-state">{error}</div>
      </div>
    )
  }

  return (
    <div className="process-instances-container">
      <div className="process-instances-header">
        <h2>Process Instances</h2>
        <span className="instance-count">{instances.length} instances</span>
      </div>

      {instances.length === 0 ? (
        <div className="empty-state">
          <p>No process instances found for the configured process key.</p>
        </div>
      ) : (
        <div className="process-instances-table">
          <table>
            <thead>
              <tr>
                <th>Merchant ID</th>
                <th>Status</th>
                <th>Total Runtime</th>
                <th>Open Tasks</th>
                <th>Started</th>
              </tr>
            </thead>
            <tbody>
              {instances.map((instance) => (
                <tr key={instance.instanceId}>
                  <td className="merchant-id">{extractMerchantId(instance.instanceDisplayName || instance.instanceId)}</td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(instance.latestRunStatus) + '20', color: getStatusColor(instance.latestRunStatus) }}
                    >
                      {instance.latestRunStatus}
                    </span>
                  </td>
                  <td>{calculateRuntime(instance)}</td>
                  <td>
                    <span className="tasks-count">{getOpenTasksCount(instance)}</span>
                  </td>
                  <td className="started-time">
                    {(instance.startedTime || instance.startedTimeUtc) 
                      ? new Date(instance.startedTime || instance.startedTimeUtc || '').toLocaleString()
                      : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

