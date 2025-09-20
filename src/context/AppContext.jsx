import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  documents: [],
  scenarios: [],
  notifications: [],
  user: {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    organization: 'Acme Corp',
    role: 'Analyst'
  },
  organization: {
    id: '1',
    name: 'Acme Corp',
    planTier: 'Pro'
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_DOCUMENT':
      return {
        ...state,
        documents: [...state.documents, action.payload]
      }
    case 'UPDATE_DOCUMENT':
      return {
        ...state,
        documents: state.documents.map(doc =>
          doc.id === action.payload.id ? { ...doc, ...action.payload } : doc
        )
      }
    case 'ADD_SCENARIO':
      return {
        ...state,
        scenarios: [...state.scenarios, action.payload]
      }
    case 'UPDATE_SCENARIO':
      return {
        ...state,
        scenarios: state.scenarios.map(scenario =>
          scenario.id === action.payload.id ? { ...scenario, ...action.payload } : scenario
        )
      }
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload]
      }
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}