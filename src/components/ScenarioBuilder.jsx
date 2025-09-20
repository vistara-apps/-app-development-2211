import React, { useState } from 'react'
import { X, TrendingUp, FileText, Settings } from 'lucide-react'

export default function ScenarioBuilder({ documents, onCreateScenario, onClose, variant = 'simple' }) {
  const [selectedDocument, setSelectedDocument] = useState('')
  const [prompt, setPrompt] = useState('')
  const [scenarioType, setScenarioType] = useState('what-if')
  const [timeframe, setTimeframe] = useState('6-months')
  const [factors, setFactors] = useState([])

  const scenarioTypes = [
    { value: 'what-if', label: 'What-If Analysis', description: 'Explore potential outcomes of specific changes' },
    { value: 'risk-assessment', label: 'Risk Assessment', description: 'Analyze potential risks and their impacts' },
    { value: 'optimization', label: 'Optimization', description: 'Find the best approach for desired outcomes' }
  ]

  const timeframes = [
    { value: '1-month', label: '1 Month' },
    { value: '3-months', label: '3 Months' },
    { value: '6-months', label: '6 Months' },
    { value: '1-year', label: '1 Year' },
    { value: '2-years', label: '2 Years' }
  ]

  const availableFactors = [
    'Market Conditions',
    'Resource Availability',
    'Regulatory Changes',
    'Competition',
    'Technology Adoption',
    'Economic Climate'
  ]

  const handleFactorToggle = (factor) => {
    setFactors(prev => 
      prev.includes(factor) 
        ? prev.filter(f => f !== factor)
        : [...prev, factor]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedDocument || !prompt.trim()) return

    onCreateScenario({
      documentId: selectedDocument,
      prompt: prompt.trim(),
      params: {
        type: scenarioType,
        timeframe,
        factors
      }
    })
  }

  const isValid = selectedDocument && prompt.trim()

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-semibold text-foreground">Create New Scenario</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-border rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-muted" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Document Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Base Document
            </label>
            <select
              value={selectedDocument}
              onChange={(e) => setSelectedDocument(e.target.value)}
              className="input"
              required
            >
              <option value="">Select a document...</option>
              {documents.filter(doc => doc.status === 'completed').map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.fileName}
                </option>
              ))}
            </select>
            <p className="text-sm text-muted mt-1">
              Choose the document you want to base your scenario on
            </p>
          </div>

          {/* Scenario Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Scenario Type
            </label>
            <div className="grid grid-cols-1 gap-3">
              {scenarioTypes.map(type => (
                <label key={type.value} className="relative">
                  <input
                    type="radio"
                    name="scenarioType"
                    value={type.value}
                    checked={scenarioType === type.value}
                    onChange={(e) => setScenarioType(e.target.value)}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    scenarioType === type.value
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{type.label}</h3>
                        <p className="text-sm text-muted mt-1">{type.description}</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        scenarioType === type.value
                          ? 'border-accent bg-accent'
                          : 'border-border'
                      }`}>
                        {scenarioType === type.value && (
                          <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Scenario Prompt */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Scenario Description
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the scenario you want to analyze (e.g., 'What would happen if we increase our budget by 20%?')"
              className="input min-h-[100px] resize-y"
              required
            />
            <p className="text-sm text-muted mt-1">
              Be specific about what you want to analyze or test
            </p>
          </div>

          {/* Parameters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Timeframe */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Timeframe
              </label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="input"
              >
                {timeframes.map(tf => (
                  <option key={tf.value} value={tf.value}>
                    {tf.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Factors */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Consider Factors
              </label>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {availableFactors.map(factor => (
                  <label key={factor} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={factors.includes(factor)}
                      onChange={() => handleFactorToggle(factor)}
                      className="rounded border-border text-accent focus:ring-accent"
                    />
                    <span className="text-sm text-foreground">{factor}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className={`flex-1 ${
                isValid 
                  ? 'btn-primary' 
                  : 'bg-muted text-muted cursor-not-allowed px-4 py-2 rounded-md'
              }`}
            >
              Create Scenario
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}