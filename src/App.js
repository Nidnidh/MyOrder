import React, { useState, useEffect } from 'react';
import StudyAbroadTab from './components/StudyAbroadTab';
import CanadaImmigrationTab from './components/CanadaImmigrationTab';

function App() {
 
const getInitialTab = () => {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  if (tab === "immigrate") return "immigrate";
  return "study";
};

const [mainTab, setMainTab] = useState(getInitialTab);
  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam === 'study' || tabParam === 'immigrate') {
        setMainTab(tabParam);
      } else {
        setMainTab('study'); 
      }
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const handleMainTabChange = (newTab) => {
    setMainTab(newTab);
    const params = new URLSearchParams(window.location.search);
    params.set('tab', newTab);
    params.delete('subTab'); 
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({ path: newUrl }, '', newUrl);
  };

  const getElementorStyle = (isActive, position) => ({
    padding: '16px 36px',
    fontSize: '18px',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    cursor: 'pointer',
    fontWeight: '700',
    border: '2px solid #2605fc',
    background: isActive ? '#2605fc' : '#ffffff', 
    color: isActive ? '#ffffff' : '#2605fc', 
    transition: 'all 0.25s ease-in-out',
    minWidth: '240px',
    textAlign: 'center',
    outline: 'none',
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: position === 'left' ? '8px 0 0 8px' : '0 8px 8px 0',
    boxShadow: isActive ? '0 4px 12px rgba(38, 5, 252, 0.25)' : '0 2px 4px rgba(0,0,0,0.04)'
  });

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen py-10 px-4">
      <div className="max-w-[1140px] mx-auto bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        
        <div 
          className="e-n-tabs-heading" 
          role="tablist" 
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            marginBottom: '32px'
          }}
        >
          <button 
            id="e-n-tab-title-1118373861" 
            className={`e-n-tab-title ${mainTab === 'study' ? 'elementor-active' : ''}`} 
            aria-selected={mainTab === 'study' ? "true" : "false"} 
            role="tab" 
            style={getElementorStyle(mainTab === 'study', 'left')}
            onClick={() => handleMainTabChange('study')}
          >
            <span className="e-n-tab-title-text">Study Abroad</span>
          </button>
          
          <button 
            id="e-n-tab-title-1118373862" 
            className={`e-n-tab-title ${mainTab === 'immigrate' ? 'elementor-active' : ''}`} 
            aria-selected={mainTab === 'immigrate' ? "true" : "false"} 
            role="tab" 
            style={getElementorStyle(mainTab === 'immigrate', 'right')}
            onClick={() => handleMainTabChange('immigrate')}
          >
            <span className="e-n-tab-title-text">Immigrate to Canada</span>
          </button>
        </div>

        <div className="w-full transition-all duration-300">
          {mainTab === 'study' && <StudyAbroadTab />}
          {mainTab === 'immigrate' && <CanadaImmigrationTab />}
        </div>

      </div>
    </div>
  );
}

export default App;