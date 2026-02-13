import { useState, useCallback } from 'react'
import { PDFDocument } from 'pdf-lib'
import FileUpload from './FileUpload'
import FileList from './FileList'
import './PDFMerger.css'

function PDFMerger() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)

  const handleFiles = useCallback((newFiles) => {
    const pdfFiles = Array.from(newFiles).filter(file => 
      file.type === 'application/pdf'
    )

    if (pdfFiles.length === 0) {
      alert('Please select PDF files only.')
      return
    }

    const fileObjects = pdfFiles.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      file: file
    }))

    setFiles(prev => [...prev, ...fileObjects])
  }, [])

  const removeFile = useCallback((id) => {
    setFiles(prev => prev.filter(file => file.id !== id))
  }, [])

  const clearFiles = useCallback(() => {
    if (files.length === 0) return
    if (!confirm('Are you sure you want to clear all files?')) {
      return
    }
    setFiles([])
  }, [files.length])

  const reorderFiles = useCallback((fromIndex, toIndex) => {
    setFiles(prev => {
      const newFiles = [...prev]
      const [movedFile] = newFiles.splice(fromIndex, 1)
      newFiles.splice(toIndex, 0, movedFile)
      return newFiles
    })
  }, [])

  const mergePDFs = useCallback(async () => {
    if (files.length === 0) {
      alert('Please upload at least one PDF file.')
      return
    }

    if (files.length === 1) {
      alert('Please upload at least two PDF files to merge.')
      return
    }

    try {
      setLoading(true)

      const mergedPdf = await PDFDocument.create()

      // Process files in order
      for (const fileObj of files) {
        const arrayBuffer = await fileObj.file.arrayBuffer()
        const pdf = await PDFDocument.load(arrayBuffer)
        const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
        
        pages.forEach((page) => {
          mergedPdf.addPage(page)
        })
      }

      // Generate merged PDF
      const mergedPdfBytes = await mergedPdf.save()
      
      // Create download link
      const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'merged.pdf'
      document.body.appendChild(a)
      a.click()
      URL.revokeObjectURL(url)
      document.body.removeChild(a)

      // Clear files after successful merge
      setFiles([])
      alert('PDFs merged successfully!')
    } catch (error) {
      console.error('Error merging PDFs:', error)
      alert('Error merging PDFs: ' + error.message)
    } finally {
      setLoading(false)
    }
  }, [files])

  return (
    <div className="pdf-merger">
      <header>
        <h1>PDF Merger</h1>
        <p className="subtitle">Upload, rearrange, and merge your PDF files</p>
      </header>

      <main>
        <FileUpload onFilesSelected={handleFiles} disabled={loading} />

        {files.length > 0 && (
          <div className="files-section">
            <h2>Uploaded Files</h2>
            <p className="hint">Drag files to reorder them</p>
            <FileList 
              files={files} 
              onRemove={removeFile}
              onReorder={reorderFiles}
            />
            <div className="actions">
              <button 
                className="btn btn-secondary" 
                onClick={clearFiles}
                disabled={loading}
              >
                Clear All
              </button>
              <button 
                className="btn btn-primary" 
                onClick={mergePDFs}
                disabled={loading || files.length < 2}
              >
                Merge PDFs
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Processing...</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default PDFMerger
