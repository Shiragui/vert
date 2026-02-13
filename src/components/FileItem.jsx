import './FileItem.css'

function FileItem({
  file,
  index,
  order,
  isDragging,
  isDragOver,
  onRemove,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  onDragLeave
}) {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <li
      className={`file-item ${isDragging ? 'dragging' : ''} ${isDragOver ? 'drag-over' : ''}`}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragLeave={onDragLeave}
    >
      <div className="file-info">
        <div className="file-order">{order}</div>
        <svg className="file-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        <div className="file-details">
          <div className="file-name" title={file.name}>{file.name}</div>
          <div className="file-size">{formatFileSize(file.size)}</div>
        </div>
      </div>
      <div className="file-actions">
        <span className="drag-handle" title="Drag to reorder">⋮⋮</span>
        <button className="btn-remove" onClick={onRemove}>Remove</button>
      </div>
    </li>
  )
}

export default FileItem
