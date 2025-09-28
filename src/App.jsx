import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import NewsFeed from './components/NewsFeed'
import Portfolio from './components/Portfolio'
import Alerts from './components/Alerts'
import Calendar from './components/Calendar'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'news':
        return <NewsFeed />
      case 'portfolio':
        return <Portfolio />
      case 'alerts':
        return <Alerts />
      case 'calendar':
        return <Calendar />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>
    </div>
  )
}

export default App