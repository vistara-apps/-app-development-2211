import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import DocumentsView from './components/DocumentsView'
import ScenariosView from './components/ScenariosView'
import TeamView from './components/TeamView'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'documents':
        return <DocumentsView />
      case 'scenarios':
        return <ScenariosView />
      case 'team':
        return <TeamView />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <AppShell currentView={currentView} onViewChange={setCurrentView}>
        {renderView()}
      </AppShell>
    </AppProvider>
  )
}

export default App