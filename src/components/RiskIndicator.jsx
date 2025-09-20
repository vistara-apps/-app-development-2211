import React from 'react'
import { AlertTriangle, Shield, AlertCircle } from 'lucide-react'

export default function RiskIndicator({ score, variant = 'default' }) {
  const getRiskLevel = (score) => {
    if (score >= 80) return 'high'
    if (score >= 50) return 'medium'
    return 'low'
  }

  const riskLevel = getRiskLevel(score)

  const config = {
    low: {
      color: 'text-green-600',
      bg: 'bg-green-100',
      icon: Shield,
      label: 'Low Risk'
    },
    medium: {
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
      icon: AlertCircle,
      label: 'Medium Risk'
    },
    high: {
      color: 'text-red-600',
      bg: 'bg-red-100',
      icon: AlertTriangle,
      label: 'High Risk'
    }
  }

  const { color, bg, icon: Icon, label } = config[riskLevel]

  if (variant === 'simple') {
    return (
      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${bg} ${color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {score}
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg ${bg}`}>
      <Icon className={`w-4 h-4 ${color}`} />
      <div>
        <p className={`text-sm font-medium ${color}`}>{label}</p>
        <p className={`text-xs ${color}`}>Score: {score}</p>
      </div>
    </div>
  )
}