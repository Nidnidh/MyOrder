import React, { useState, useEffect } from 'react';

const TAB_CONFIG = {
  Destinations: {
    label: 'Explore Study Destinations',
    isCustomContent: true 
  },
  Canada: { label: 'Canada', programs: ['Business', 'IT', 'Healthcare'] },
  Australia: { label: 'Australia', programs: ['Engineering', 'Nursing'] },
  UK: { label: 'United Kingdom', programs: ['Finance', 'Law', 'Computer Science'] },
  USA: { label: 'United States', programs: ['STEM', 'Business'] },
  Germany: { label: 'Germany', programs: ['Engineering', 'Tech'] },
  Netherlands: { label: 'Netherlands', programs: ['Business', 'Logistics', 'Tech'] },
  Ireland: { label: 'Ireland', programs: ['Data Science', 'Pharma', 'IT'] },
  NewZealand: { label: 'New Zealand', programs: ['Agriculture', 'Hospitality'] },
  Singapore: { label: 'Singapore', programs: ['Business', 'Finance', 'Management', 'Law'] },
  UnitedArabEmirates: { label: 'United Arab Emirates', programs: ['Business', 'Finance'] }
};

const VALID_TABS = Object.keys(TAB_CONFIG);

const StudyAbroadTabs = () => {
  const [activeTab, setActiveTab] = useState('Destinations');

  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      const subTabParam = params.get('subTab');
      if (subTabParam && VALID_TABS.includes(subTabParam)) {
        setActiveTab(subTabParam);
      } else {
        setActiveTab('Destinations');
      }
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const openProgram = (countryName) => {
    setActiveTab(countryName);
    const params = new URLSearchParams(window.location.search);
    params.set('subTab', countryName);
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({ path: newUrl }, '', newUrl);
  };

  return (
    <div className="custom-v-tabs-container">
      <style>{`
        
        .custom-v-tabs-container { display: flex; font-family: 'Calibri', 'Open Sans', sans-serif; border: 1px solid #ccc; background-color: #fff; min-height: 400px; max-width: 1000px; margin: 20px auto; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1); width: 100%; }
        .tab-country-links { flex: 30%; background-color: #f7f9fc; border-right: 1px solid #ddd; display: flex; flex-direction: column; padding: 15px 12px; gap: 6px; }
        .tab-country-header { padding: 10px 14px 18px 14px; font-weight: bold; color: #333; border-bottom: 1px solid #ddd; display: flex; align-items: center; gap: 10px; font-size: 1.1em; margin-bottom: 10px; }
        .tab-country-btn { padding: 14px 20px; border: none; outline: none; background: transparent; cursor: pointer; text-align: center; color: #555; font-size: 1em; font-weight: 500; transition: all 0.25s ease-in-out; border-radius: 50px; border-bottom: 1px solid #eee; }
        .tab-country-btn:hover { background-color: #f1f5f9; color: #2605fc; }
        .tab-country-btn.active { background-color: #2605fc; color: white !important; font-weight: bold; box-shadow: 0 4px 10px rgba(38, 5, 252, 0.2); border-bottom: 1px solid #2605fc; }
        .tab-program-content-area { flex: 70%; padding: 30px; display: flex; flex-direction: column; gap: 10px; }
        .tab-program-content { display: none; animation: fadeIn 0.4s; }
        .tab-program-content.active { display: block; }
        .program-header { display: flex; align-items: center; gap: 10px; font-size: 1.4em; font-weight: bold; color: #333; margin-bottom: 15px; border-bottom: 2px solid #2605fc; padding-bottom: 10px; }
        .program-list { font-size: 1.1em; line-height: 1.8; color: #444; list-style-type: none; padding: 0; }
        .program-list li::before { content: "•"; color: #2605fc; font-weight: bold; display: inline-block; width: 1em; margin-left: -1em; }
        .icon img { width: 20px; height: 20px; vertical-align: middle; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @media screen and (max-width: 768px) { .custom-v-tabs-container { flex-direction: column; height: auto; } .tab-country-links { flex: 100%; border-right: none; border-bottom: 1px solid #ddd; padding: 12px; } .tab-program-content-area { flex: 100%; padding: 20px; } .tab-country-btn { text-align: center; } }
      `}</style>

 
      <div className="tab-country-links">
        <div className="tab-country-header">
          <span className="icon">
            <img draggable="false" role="img" className="emoji" alt="🌍" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f30d.svg" />
          </span> 
          Country
        </div>
        {Object.entries(TAB_CONFIG).map(([key, config]) => (
          <button
            key={key}
            className={`tab-country-btn ${activeTab === key ? 'active' : ''}`}
            onClick={() => openProgram(key)}
          >
            {config.label}
          </button>
        ))}
      </div>

   
      <div className="tab-program-content-area">
        <div className="program-header">
          <span className="icon">
            <img draggable="false" role="img" className="emoji" alt="🎓" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f393.svg" />
          </span> 
          Popular Programs
        </div>
        

        <div id="Destinations" className={`tab-program-content ${activeTab === 'Destinations' ? 'active' : ''}`}>
          <div className="program-list">
            <h4>Dreaming of Studying Abroad? Here’s Where You Can Go</h4>
            <p>From top-ranked universities in the UK to student-friendly pathways in Canada and cutting-edge education systems in the USA, international education offers endless possibilities.</p>
            <img src="https://neximmvisa.com/wp-content/uploads/2026/03/study-in-abroad-for-students-1.jpg" alt="Study Abroad Group" style={{ maxWidth: '100%', height: 'auto', borderRadius: '4px' }} />
            <br /><br />
            <div style={{ textAlign: 'center' }}>
              <a href="https://wa.me/919056999123" style={{ textDecoration: 'none', color: '#fff', padding: '10px 20px', background: '#2605fc', display: 'inline-block', borderRadius: '4px', fontWeight: 'bold' }}>
                Start Discovering
              </a>
            </div>
          </div>
        </div>

      
        {Object.entries(TAB_CONFIG)
          .filter(([_, config]) => !config.isCustomContent)
          .map(([key, config]) => (
            <div key={key} id={key} className={`tab-program-content ${activeTab === key ? 'active' : ''}`}>
              <ul className="program-list">
                {config.programs?.map((program, index) => (
                  <li key={index}>{program}</li>
                ))}
              </ul>
            </div>
          ))}

      </div>
    </div>
  );
};

export default StudyAbroadTabs;