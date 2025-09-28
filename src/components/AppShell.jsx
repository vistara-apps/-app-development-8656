import React from 'react'
import { Home, Newspaper, Wallet, Bell, Calendar, TrendingUp } from 'lucide-react'

const AppShell = ({ children, activeTab, onTabChange }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'portfolio', label: 'Portfolio', icon: Wallet },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'calendar', label: 'Calendar', icon: Calendar }
  ]

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-surface border-b border-gray-800 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-8 h-8 text-accent" />
            <h1 className="text-xl font-bold text-text-primary">CryptoPulse AI</h1>
          </div>
          <div className="hidden sm:flex items-center space-x-6">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-primary text-white' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6">
          {children}
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="sm:hidden bg-surface border-t border-gray-800">
        <div className="flex justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-md transition-colors ${
                  activeTab === tab.id 
                    ? 'text-primary' 
                    : 'text-text-secondary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default AppShell