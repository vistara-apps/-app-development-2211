import React from 'react'
import { 
  LayoutDashboard, 
  FileText, 
  TrendingUp, 
  Users, 
  Bell,
  Settings,
  Search,
  ChevronDown
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'documents', name: 'Documents', icon: FileText },
  { id: 'scenarios', name: 'Scenarios', icon: TrendingUp },
  { id: 'team', name: 'Team', icon: Users },
]

export default function AppShell({ children, currentView, onViewChange }) {
  const { state } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IG</span>
                </div>
                <h1 className="text-xl font-bold text-foreground">InsightGuard</h1>
              </div>
              
              <nav className="hidden md:flex space-x-1">
                {navigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => onViewChange(item.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        currentView === item.id
                          ? 'bg-accent text-white'
                          : 'text-muted hover:text-foreground hover:bg-background'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-3 bg-background border rounded-md px-3 py-2">
                <Search className="w-4 h-4 text-muted" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="bg-transparent border-none outline-none text-sm placeholder-muted w-48"
                />
              </div>
              
              <button className="relative p-2 text-muted hover:text-foreground rounded-md hover:bg-background">
                <Bell className="w-5 h-5" />
                {state.notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></span>
                )}
              </button>

              <div className="flex items-center space-x-2 bg-background border rounded-md px-3 py-2">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">
                    {state.user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <span className="text-sm font-medium hidden sm:block">{state.user.name}</span>
                <ChevronDown className="w-4 h-4 text-muted" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}