import { useState } from 'react'
import Tabs from './components/Tabs'
import PDFMerger from './components/PDFMerger'
import WordCounter from './components/WordCounter'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('pdf')

  return (
    <div className="app">
      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === 'pdf' && <PDFMerger />}
      {activeTab === 'word-counter' && <WordCounter />}
    </div>
  )
}

export default App
