/**
 * App.jsx
 * Main application layout.
 */

import { useState } from 'react';
import { useParser } from './context/ParserContext.jsx';
import GrammarInput from './components/GrammarInput.jsx';
import DFAViewer from './components/DFAViewer.jsx';
import ParsingTable from './components/ParsingTable.jsx';
import ParserSimulator from './components/ParserSimulator.jsx';
import FirstSetsPanel from './components/FirstSetsPanel.jsx';

const tabs = [
  { id: 'grammar', label: 'Grammar' },
  { id: 'firstSets', label: 'FIRST Sets' },
  { id: 'dfa', label: 'DFA' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'table', label: 'Parsing Table' },
];

export default function App() {
  const { darkMode, setDarkMode } = useParser();
  const [activeTab, setActiveTab] = useState('grammar');

  const renderTab = () => {
    if (activeTab === 'grammar') return <GrammarInput />;
    if (activeTab === 'firstSets') return <FirstSetsPanel />;
    if (activeTab === 'dfa') return <DFAViewer />;
    if (activeTab === 'simulator') return <ParserSimulator />;
    return <ParsingTable />;
  };

  return (
    <div className={`app-root ${darkMode ? 'dark' : 'light'}`}>
      <header className={`app-header ${darkMode ? 'dark' : 'light'}`}>
        <div className="header-left">
          <span className="header-logo">CLR</span>
          <div className="header-copy">
            <span className="header-title">LR(1) Parser</span>
            <span className="header-sub">Canonical collection visualizer</span>
          </div>
        </div>
        <div className="header-right">
          <a
            href="https://en.wikipedia.org/wiki/LR_parser"
            target="_blank"
            rel="noopener noreferrer"
            className="header-link"
          >
            LR Parsing
          </a>
          <button
            className="dark-toggle"
            onClick={() => setDarkMode(d => !d)}
            title="Toggle dark mode"
          >
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="content-area">
          <nav className="tab-menu" aria-label="Parser sections">
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`tab-menu-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className={`tab-panel tab-${activeTab}`}>
            {renderTab()}
          </div>
        </div>
      </main>
    </div>
  );
}
