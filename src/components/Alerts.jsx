import React, { useState, useEffect } from 'react'
import Card from './Card'
import { Plus, Trash2, Bell, BellOff, TrendingUp, TrendingDown, Volume2 } from 'lucide-react'

const Alerts = () => {
  const [alerts, setAlerts] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newAlert, setNewAlert] = useState({
    type: 'price',
    token: '',
    condition: 'above',
    threshold: '',
    name: ''
  })

  useEffect(() => {
    // Mock alerts data
    setAlerts([
      {
        id: 1,
        name: 'BTC Price Alert',
        type: 'price',
        token: 'BTC',
        condition: 'above',
        threshold: 45000,
        isActive: true,
        createdAt: '2024-01-15T10:00:00Z',
        triggered: false
      },
      {
        id: 2,
        name: 'ETH Volume Spike',
        type: 'volume',
        token: 'ETH',
        condition: 'above',
        threshold: 1000000,
        isActive: true,
        createdAt: '2024-01-14T15:30:00Z',
        triggered: true
      },
      {
        id: 3,
        name: 'ADA Support Level',
        type: 'price',
        token: 'ADA',
        condition: 'below',
        threshold: 0.4,
        isActive: false,
        createdAt: '2024-01-13T09:15:00Z',
        triggered: false
      }
    ])
  }, [])

  const handleAddAlert = (e) => {
    e.preventDefault()
    if (newAlert.token && newAlert.threshold && newAlert.name) {
      const alert = {
        id: Date.now(),
        name: newAlert.name,
        type: newAlert.type,
        token: newAlert.token.toUpperCase(),
        condition: newAlert.condition,
        threshold: parseFloat(newAlert.threshold),
        isActive: true,
        createdAt: new Date().toISOString(),
        triggered: false
      }
      
      setAlerts([...alerts, alert])
      setNewAlert({ type: 'price', token: '', condition: 'above', threshold: '', name: '' })
      setShowAddForm(false)
    }
  }

  const toggleAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
    ))
  }

  const removeAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'price':
        return <TrendingUp className="w-5 h-5" />
      case 'volume':
        return <Volume2 className="w-5 h-5" />
      default:
        return <Bell className="w-5 h-5" />
    }
  }

  const getConditionIcon = (condition) => {
    return condition === 'above' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />
  }

  const formatThreshold = (type, threshold) => {
    if (type === 'price') {
      return `$${threshold.toLocaleString()}`
    }
    if (type === 'volume') {
      return threshold.toLocaleString()
    }
    return threshold.toString()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-text-primary mb-4 sm:mb-0">Market Alerts</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Alert</span>
        </button>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <Bell className="w-8 h-8 text-accent" />
            <div>
              <p className="text-sm text-text-secondary">Active Alerts</p>
              <p className="text-2xl font-bold text-text-primary">
                {alerts.filter(alert => alert.isActive).length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-red-400" />
            <div>
              <p className="text-sm text-text-secondary">Triggered Today</p>
              <p className="text-2xl font-bold text-text-primary">
                {alerts.filter(alert => alert.triggered).length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <BellOff className="w-8 h-8 text-text-secondary" />
            <div>
              <p className="text-sm text-text-secondary">Inactive</p>
              <p className="text-2xl font-bold text-text-primary">
                {alerts.filter(alert => !alert.isActive).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Add Alert Form */}
      {showAddForm && (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Alert</h3>
          <form onSubmit={handleAddAlert} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Alert Name"
                value={newAlert.name}
                onChange={(e) => setNewAlert({ ...newAlert, name: e.target.value })}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <input
                type="text"
                placeholder="Token Symbol (e.g., BTC)"
                value={newAlert.token}
                onChange={(e) => setNewAlert({ ...newAlert, token: e.target.value })}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <select
                value={newAlert.type}
                onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value })}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="price">Price Alert</option>
                <option value="volume">Volume Alert</option>
              </select>
              
              <select
                value={newAlert.condition}
                onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value })}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="above">Goes Above</option>
                <option value="below">Goes Below</option>
              </select>
              
              <input
                type="number"
                step="any"
                placeholder="Threshold Value"
                value={newAlert.threshold}
                onChange={(e) => setNewAlert({ ...newAlert, threshold: e.target.value })}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="flex space-x-2">
              <button
                type="submit"
                className="px-4 py-2 bg-accent text-white rounded-md hover:bg-green-600 transition-colors"
              >
                Create Alert
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card key={alert.id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-md ${alert.isActive ? 'bg-accent bg-opacity-20' : 'bg-gray-700'}`}>
                  {getAlertIcon(alert.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-text-primary">{alert.name}</h3>
                    {alert.triggered && (
                      <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                        Triggered
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span className="font-medium text-text-primary">{alert.token}</span>
                    <div className="flex items-center space-x-1">
                      {getConditionIcon(alert.condition)}
                      <span>Goes {alert.condition}</span>
                    </div>
                    <span className="font-medium">{formatThreshold(alert.type, alert.threshold)}</span>
                    <span>•</span>
                    <span>{alert.type} alert</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleAlert(alert.id)}
                  className={`p-2 rounded-md transition-colors ${
                    alert.isActive 
                      ? 'text-accent hover:bg-accent hover:bg-opacity-20' 
                      : 'text-text-secondary hover:bg-gray-700'
                  }`}
                >
                  {alert.isActive ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                </button>
                
                <button
                  onClick={() => removeAlert(alert.id)}
                  className="p-2 text-text-secondary hover:text-red-400 hover:bg-red-400 hover:bg-opacity-20 rounded-md transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {alerts.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No alerts created yet. Set up your first alert to get notified of market movements.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Alerts