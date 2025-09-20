import React, { useState, useRef } from 'react'
import { Upload, X, FileText, File, AlertCircle } from 'lucide-react'

export default function DocumentUploader({ onUpload, onClose, variant = 'dragDrop' }) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  const acceptedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain'
  ]

  const maxFileSize = 10 * 1024 * 1024 // 10MB

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFileSelection(files[0])
    }
  }

  const handleFileSelection = (file) => {
    setError('')

    // Validate file type
    if (!acceptedTypes.includes(file.type)) {
      setError('Please select a PDF, Word document, Excel file, or text file.')
      return
    }

    // Validate file size
    if (file.size > maxFileSize) {
      setError('File size must be less than 10MB.')
      return
    }

    setSelectedFile(file)
  }

  const handleFileInput = (e) => {
    const files = e.target.files
    if (files && files[0]) {
      handleFileSelection(files[0])
    }
  }

  const handleUpload = () => {
    if (selectedFile) {
      onUpload(selectedFile)
      setSelectedFile(null)
      setError('')
    }
  }

  const getFileIcon = (file) => {
    if (file.type === 'application/pdf') return FileText
    if (file.type.includes('word')) return FileText
    if (file.type.includes('sheet')) return File
    return File
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="card max-w-lg w-full animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Upload Document</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-border rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!selectedFile ? (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? 'border-accent bg-accent/5'
                  : 'border-border hover:border-accent/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Drop your document here
              </h3>
              <p className="text-muted mb-4">
                or click to browse your files
              </p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary"
              >
                Select File
              </button>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileInput}
                accept=".pdf,.docx,.xlsx,.txt"
                className="hidden"
              />
              <p className="text-sm text-muted mt-4">
                Supports PDF, Word, Excel, and text files up to 10MB
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-4 bg-background rounded-lg border">
                {React.createElement(getFileIcon(selectedFile), { 
                  className: "w-8 h-8 text-accent" 
                })}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-sm text-muted">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="p-1 hover:bg-border rounded"
                >
                  <X className="w-4 h-4 text-muted" />
                </button>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setSelectedFile(null)}
                  className="btn-secondary flex-1"
                >
                  Choose Different File
                </button>
                <button
                  onClick={handleUpload}
                  className="btn-primary flex-1"
                >
                  Upload & Analyze
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}