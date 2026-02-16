import { useState } from 'react'
import './WordCounter.css'

function WordCounter() {
  const [text, setText] = useState('')
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    paragraphs: 0,
    sentences: 0
  })

  const calculateStats = (inputText) => {
    const trimmed = inputText.trim()
    
    const words = trimmed === '' ? 0 : trimmed.split(/\s+/).filter(word => word.length > 0).length
    const characters = inputText.length
    const charactersNoSpaces = inputText.replace(/\s/g, '').length
    const paragraphs = trimmed === '' ? 0 : trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0).length || 1
    const sentences = trimmed === '' ? 0 : trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0).length

    return {
      words,
      characters,
      charactersNoSpaces,
      paragraphs,
      sentences
    }
  }

  const handleTextChange = (e) => {
    const newText = e.target.value
    setText(newText)
    setStats(calculateStats(newText))
  }

  const handleClear = () => {
    if (text.trim() === '') return
    if (!confirm('Are you sure you want to clear all text?')) {
      return
    }
    setText('')
    setStats({
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      paragraphs: 0,
      sentences: 0
    })
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  return (
    <div className="word-counter">
      <header>
        <h1>Word Counter</h1>
        <p className="subtitle">Count words, characters, paragraphs, and more</p>
      </header>

      <main>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.words.toLocaleString()}</div>
            <div className="stat-label">Words</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.characters.toLocaleString()}</div>
            <div className="stat-label">Characters</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.charactersNoSpaces.toLocaleString()}</div>
            <div className="stat-label">Characters (no spaces)</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.paragraphs.toLocaleString()}</div>
            <div className="stat-label">Paragraphs</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.sentences.toLocaleString()}</div>
            <div className="stat-label">Sentences</div>
          </div>
        </div>

        <div className="text-area-container">
          <div className="text-area-header">
            <h2>Your Text</h2>
            <div className="text-actions">
              <button className="btn btn-secondary" onClick={handleCopy} disabled={!text.trim()}>
                Copy Text
              </button>
              <button className="btn btn-secondary" onClick={handleClear} disabled={!text.trim()}>
                Clear
              </button>
            </div>
          </div>
          <textarea
            className="text-input"
            placeholder="Start typing or paste your text here..."
            value={text}
            onChange={handleTextChange}
            rows={15}
          />
        </div>
      </main>
    </div>
  )
}

export default WordCounter
