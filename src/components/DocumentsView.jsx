import React, { useState } from 'react'
import { FileText, Upload, Search, Filter, MoreVertical, Eye, Download, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import DocumentUploader from './DocumentUploader'
import RiskIndicator from './RiskIndicator'

export default function DocumentsView() {
  const { state, dispatch } = useApp()
  const [showUploader, setShowUploader] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRisk, setFilterRisk] = useState('all')

  const filteredDocuments = state.documents.filter(doc => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRisk = filterRisk === 'all' || 
      (filterRisk === 'low' && doc.riskScore < 50) ||
      (filterRisk === 'medium' && doc.riskScore >= 50 && doc.riskScore < 80) ||
      (filterRisk === 'high' && doc.riskScore >= 80)
    
    return matchesSearch && matchesRisk
  })

  const handleDocumentUpload = (file) => {
    const newDocument = {
      id: Date.now().toString(),
      fileName: file.name,
      uploadedAt: new Date().toISOString(),
      processedAt: null,
      textContent: '',
      riskScore: Math.floor(Math.random() * 100),
      metadata: {
        size: file.size,
        type: file.type
      },
      status: 'processing'
    }

    dispatch({ type: 'ADD_DOCUMENT', payload: newDocument })

    // Simulate processing
    setTimeout(() => {
      dispatch({ 
        type: 'UPDATE_DOCUMENT', 
        payload: { 
          ...newDocument, 
          status: 'completed',
          processedAt: new Date().toISOString(),
          textContent: 'Sample extracted text content...'
        }
      })
    }, 3000)

    setShowUploader(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Documents</h1>
          <p className="text-muted mt-1">Manage and analyze your documents</p>
        </div>
        <button 
          onClick={() => setShowUploader(true)}
          className="btn-primary mt-4 sm:mt-0"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Document
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
        <select
          value={filterRisk}
          onChange={(e) => setFilterRisk(e.target.value)}
          className="input w-full sm:w-auto"
        >
          <option value="all">All Risk Levels</option>
          <option value="low">Low Risk</option>
          <option value="medium">Medium Risk</option>
          <option value="high">High Risk</option>
        </select>
      </div>

      {/* Documents Grid */}
      <div className="card">
        {filteredDocuments.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-16 h-16 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No documents found</h3>
            <p className="text-muted mb-6">
              {state.documents.length === 0 
                ? "Upload your first document to get started with analysis."
                : "Try adjusting your search or filter criteria."
              }
            </p>
            <button 
              onClick={() => setShowUploader(true)}
              className="btn-primary"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </button>
          </div>
        ) : (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="bg-background border rounded-lg p-6 hover:shadow-card transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-accent/10 rounded-lg">
                        <FileText className="w-5 h-5 text-accent" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium text-foreground truncate">{doc.fileName}</h3>
                        <p className="text-sm text-muted">
                          {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button className="p-1 hover:bg-border rounded">
                      <MoreVertical className="w-4 h-4 text-muted" />
                    </button>
                  </div>

                  <div className="mb-4">
                    <RiskIndicator score={doc.riskScore} variant="simple" />
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Status</span>
                      <span className={`font-medium ${
                        doc.status === 'completed' ? 'text-green-600' : 
                        doc.status === 'processing' ? 'text-yellow-600' : 'text-muted'
                      }`}>
                        {doc.status === 'completed' ? 'Processed' : 
                         doc.status === 'processing' ? 'Processing...' : 'Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 btn-secondary text-sm py-2">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </button>
                    <button className="p-2 text-muted hover:text-foreground hover:bg-border rounded">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-muted hover:text-destructive hover:bg-border rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Document Uploader Modal */}
      {showUploader && (
        <DocumentUploader
          onUpload={handleDocumentUpload}
          onClose={() => setShowUploader(false)}
        />
      )}
    </div>
  )
}