import React from 'react'
import { 
  FileText, 
  TrendingUp, 
  AlertTriangle, 
  Users,
  Upload,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import RiskIndicator from './RiskIndicator'

export default function Dashboard() {
  const { state } = useApp()

  const stats = [
    {
      name: 'Total Documents',
      value: state.documents.length,
      icon: FileText,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Active Scenarios',
      value: state.scenarios.filter(s => s.status === 'running').length,
      icon: TrendingUp,
      change: '+8%',
      changeType: 'positive'
    },
    {
      name: 'High Risk Items',
      value: state.documents.filter(d => d.riskScore >= 80).length,
      icon: AlertTriangle,
      change: '-3%',
      changeType: 'negative'
    },
    {
      name: 'Team Members',
      value: 8,
      icon: Users,
      change: '+2',
      changeType: 'positive'
    }
  ]

  const recentDocuments = state.documents.slice(-5).reverse()
  const recentScenarios = state.scenarios.slice(-3).reverse()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted mt-1">Welcome back, {state.user.name}</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <button className="btn-secondary">
            <Upload className="w-4 h-4 mr-2" />
            Upload Document
          </button>
          <button className="btn-primary">
            <TrendingUp className="w-4 h-4 mr-2" />
            New Scenario
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">{stat.name}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-destructive'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-muted ml-2">from last month</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Documents */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Recent Documents</h2>
                <button className="text-accent text-sm font-medium hover:text-accent/80">
                  View All
                </button>
              </div>
            </div>
            <div className="p-6">
              {recentDocuments.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted mx-auto mb-4" />
                  <p className="text-muted">No documents uploaded yet</p>
                  <button className="btn-primary mt-4">
                    Upload Your First Document
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 bg-background rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-accent" />
                        <div>
                          <p className="font-medium text-foreground">{doc.fileName}</p>
                          <p className="text-sm text-muted">
                            Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RiskIndicator score={doc.riskScore} />
                        <button className="text-accent text-sm font-medium hover:text-accent/80">
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
            </div>
            <div className="p-6 space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-background hover:bg-border rounded-lg transition-colors">
                <Upload className="w-5 h-5 text-accent" />
                <span className="font-medium">Upload Document</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-background hover:bg-border rounded-lg transition-colors">
                <TrendingUp className="w-5 h-5 text-accent" />
                <span className="font-medium">Create Scenario</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-background hover:bg-border rounded-lg transition-colors">
                <BarChart3 className="w-5 h-5 text-accent" />
                <span className="font-medium">View Analytics</span>
              </button>
            </div>
          </div>

          {/* Risk Distribution */}
          <div className="card">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-semibold text-foreground">Risk Distribution</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Low Risk</span>
                  </div>
                  <span className="text-sm font-medium">45%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Medium Risk</span>
                  </div>
                  <span className="text-sm font-medium">35%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">High Risk</span>
                  </div>
                  <span className="text-sm font-medium">20%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}