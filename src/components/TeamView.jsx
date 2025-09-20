import React, { useState } from 'react'
import { Users, Plus, Mail, MoreVertical, MessageSquare, CheckCircle, Clock } from 'lucide-react'

export default function TeamView() {
  const [activeTab, setActiveTab] = useState('members')

  const teamMembers = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Analyst',
      avatar: 'JD',
      status: 'active',
      lastActive: '2 hours ago'
    },
    {
      id: '2',
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      role: 'Manager',
      avatar: 'SW',
      status: 'active',
      lastActive: '1 hour ago'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'Senior Analyst',
      avatar: 'MJ',
      status: 'away',
      lastActive: '1 day ago'
    }
  ]

  const workflows = [
    {
      id: '1',
      name: 'Document Review Process',
      description: 'Standard workflow for reviewing uploaded documents',
      steps: ['Upload', 'Analysis', 'Review', 'Approval'],
      activeStep: 2,
      assignedTo: 'Sarah Wilson',
      status: 'active'
    },
    {
      id: '2',
      name: 'Risk Assessment Protocol',
      description: 'Process for evaluating and scoring document risks',
      steps: ['Initial Scan', 'Risk Scoring', 'Manual Review', 'Sign-off'],
      activeStep: 4,
      assignedTo: 'John Doe',
      status: 'completed'
    }
  ]

  const activities = [
    {
      id: '1',
      user: 'Sarah Wilson',
      action: 'approved document',
      target: 'Financial Report Q3.pdf',
      timestamp: '2 hours ago',
      type: 'approval'
    },
    {
      id: '2',
      user: 'John Doe',
      action: 'added comment to',
      target: 'Risk Analysis Scenario #1',
      timestamp: '4 hours ago',
      type: 'comment'
    },
    {
      id: '3',
      user: 'Mike Johnson',
      action: 'created scenario',
      target: 'Market Impact Analysis',
      timestamp: '1 day ago',
      type: 'create'
    }
  ]

  const tabs = [
    { id: 'members', label: 'Team Members', icon: Users },
    { id: 'workflows', label: 'Workflows', icon: CheckCircle },
    { id: 'activity', label: 'Activity', icon: MessageSquare }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'away': return 'text-yellow-600 bg-yellow-100'
      case 'offline': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'approval': return CheckCircle
      case 'comment': return MessageSquare
      case 'create': return Plus
      default: return Clock
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Team Collaboration</h1>
          <p className="text-muted mt-1">Manage team members and workflows</p>
        </div>
        <button className="btn-primary mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Invite Member
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-muted hover:text-foreground hover:border-border'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="card">
        {activeTab === 'members' && (
          <div className="p-6">
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">{member.avatar}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{member.name}</h3>
                      <p className="text-sm text-muted">{member.email}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                      {member.status}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{member.role}</p>
                      <p className="text-xs text-muted">Last active {member.lastActive}</p>
                    </div>
                    <button className="p-2 text-muted hover:text-foreground hover:bg-border rounded">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'workflows' && (
          <div className="p-6">
            <div className="space-y-6">
              {workflows.map((workflow) => (
                <div key={workflow.id} className="p-6 bg-background rounded-lg border">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{workflow.name}</h3>
                      <p className="text-sm text-muted">{workflow.description}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      workflow.status === 'completed' 
                        ? 'text-green-600 bg-green-100' 
                        : 'text-blue-600 bg-blue-100'
                    }`}>
                      {workflow.status}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted">Progress</span>
                      <span className="text-muted">
                        Step {workflow.activeStep} of {workflow.steps.length}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      {workflow.steps.map((step, index) => (
                        <div key={index} className="flex-1">
                          <div className={`h-2 rounded-full ${
                            index < workflow.activeStep 
                              ? 'bg-accent' 
                              : index === workflow.activeStep 
                                ? 'bg-yellow-500' 
                                : 'bg-border'
                          }`}></div>
                          <p className="text-xs text-muted mt-1 text-center">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted">Assigned to:</span>
                      <span className="text-sm font-medium text-foreground">{workflow.assignedTo}</span>
                    </div>
                    <button className="btn-secondary text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="p-6">
            <div className="space-y-4">
              {activities.map((activity) => {
                const Icon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 bg-background rounded-lg">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{activity.user}</span>
                        {' '}{activity.action}{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted mt-1">{activity.timestamp}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}