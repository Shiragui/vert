import './Tabs.css'

function Tabs({ activeTab, onTabChange }) {
  return (
    <div className="tabs-container">
      <button
        className={`tab ${activeTab === 'pdf' ? 'active' : ''}`}
        onClick={() => onTabChange('pdf')}
      >
        <svg className="tab-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        PDF Merger
      </button>
      <button
        className={`tab ${activeTab === 'word-counter' ? 'active' : ''}`}
        onClick={() => onTabChange('word-counter')}
      >
        <svg className="tab-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Word Counter
      </button>
    </div>
  )
}

export default Tabs
