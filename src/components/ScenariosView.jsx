import React, { useState } from 'react'
import { TrendingUp, Plus, Play, Pause, MoreVertical, Eye, Copy, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ScenarioBuilder from './ScenarioBuilder'

export default function ScenariosView() {
  const { state, dispatch } = useApp()
  const [showBuilder, setShowBuilder] = useState(false)

  const handleCreateScenario = (scenarioData) => {
    const newScenario = {
      id: Date.now().toString(),
      documentId: scenarioData.documentId,
      prompt: scenarioData.prompt,
      simulationParams: scenarioData.params,
      status: 'running',
      results: null,
      createdAt: new Date().toISOString(),
      progress: 0
    }

    dispatch({ type: 'ADD_SCENARIO', payload: newScenario })

    // Simulate scenario processing
    const interval = setInterval(() => {
      newScenario.progress += 20
      dispatch({ type: 'UPDATE_SCENARIO', payload: newScenario })

      if (newScenario.progress >= 100) {
        clearInterval(interval)
        dispatch({ 
          type: 'UPDATE_SCENARIO', 
          payload: { 
            ...newScenario, 
            status: 'completed',
            results: {
              outcome: 'Positive impact expected',
              confidence: 85,
              risks: ['Market volatility', 'Implementation delays'],
              recommendations: ['Implement in phases', 'Monitor market conditions']
            }
          }
        })
      }
    }, 1000)

    setShowBuilder(false)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'running': return 'text-yellow-600'
      case 'failed': return 'text-destructive'
      default: return 'text-muted'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Scenarios</h1>
          <p className="text-muted mt-1">Model and analyze different outcomes</p>
        </div>
        <button 
          onClick={() => setShowBuilder(true)}
          className="btn-primary mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Scenario
        </button>
      </div>

      {/* Scenarios Grid */}
      <div className="card">
        {state.scenarios.length === 0 ? (
          <div className="p-12 text-center">
            <TrendingUp className="w-16 h-16 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No scenarios created</h3>
            <p className="text-muted mb-6">
              Create your first scenario to start modeling potential outcomes and risks.
            </p>
            <button 
              onClick={() => setShowBuilder(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Scenario
            </button>
          </div>
        ) : (
          <div className="p-6">
            <div className="space-y-4">
              {state.scenarios.map((scenario) => {
                const document = state.documents.find(d => d.id === scenario.documentId)
                return (
                  <div key={scenario.id} className="bg-background border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{scenario.prompt}</h3>
                            <p className="text-sm text-muted">
                              Based on: {document?.fileName || 'Unknown Document'}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm">
                          <span className={`font-medium ${getStatusColor(scenario.status)}`}>
                            {scenario.status === 'running' ? 'Running...' : 
                             scenario.status === 'completed' ? 'Completed' : 
                             scenario.status.charAt(0).toUpperCase() + scenario.status.slice(1)}
                          </span>
                          <span className="text-muted">
                            Created {new Date(scenario.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        {scenario.status === 'running' && (
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-muted">Progress</span>
                              <span className="text-muted">{scenario.progress}%</span>
                            </div>
                            <div className="w-full bg-border rounded-full h-2">
                              <div 
                                className="bg-accent h-2 rounded-full transition-all duration-300"
                                style={{ width: `${scenario.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}

                        {scenario.status === 'completed' && scenario.results && (
                          <div className="mt-4 p-4 bg-surface rounded-lg">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <p className="text-sm text-muted">Outcome</p>
                                <p className="font-medium">{scenario.results.outcome}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted">Confidence</p>
                                <p className="font-medium">{scenario.results.confidence}%</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted">Key Risks</p>
                                <p className="font-medium">{scenario.results.risks.length} identified</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        {scenario.status === 'running' && (
                          <button className="p-2 text-muted hover:text-foreground hover:bg-border rounded">
                            <Pause className="w-4 h-4" />
                          </button>
                        )}
                        {scenario.status === 'completed' && (
                          <>
                            <button className="p-2 text-muted hover:text-foreground hover:bg-border rounded">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-muted hover:text-foreground hover:bg-border rounded">
                              <Copy className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <button className="p-2 text-muted hover:text-destructive hover:bg-border rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-muted hover:text-foreground hover:bg-border rounded">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Scenario Builder Modal */}
      {showBuilder && (
        <ScenarioBuilder
          documents={state.documents}
          onCreateScenario={handleCreateScenario}
          onClose={() => setShowBuilder(false)}
        />
      )}
    </div>
  )
}