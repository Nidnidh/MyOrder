import React, { useState, useCallback } from 'react';
const handleWhatsAppClick = (e) => {
  e.preventDefault();
  const newUrl = `${window.location.pathname}?tab=study`;
  window.history.replaceState({}, "", newUrl);  
  window.location.href = "https://wa.me/919056999123";
};
const IMMIGRATION_SERVICES = [
   {
      id: 'PRCanada',
      label: 'PR for Canada',
      title: 'Why does Canada continue to maintain high immigration targets to support its economy?',
      isCustomContent: true,
      content: (
         <>
            <p>As per Canada’s 2025 Immigration Levels Plan, the country welcomed <a href="https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/supplementary-immigration-levels-2025-2027.html" target="_blank" rel="noreferrer" style={{ color: '#2605fc', fontWeight: '600' }}>395,000 new permanent residents</a>, reinforcing its strong focus on addressing labour shortages and supporting long-term economic growth.</p>
            <p>With strong demand for skilled professionals across key sectors such as healthcare, technology, and trades, immigration remains a core strategy to strengthen Canada’s workforce and sustain its economy.</p>
            <br />
            <div style={{ textAlign: 'center' }}>
               <a href="https://wa.me/919056999123"   onClick={handleWhatsAppClick} style={{ textDecoration: 'none', color: '#fff', padding: '12px 28px', background: '#2605fc', borderRadius: '50px', fontWeight: 'bold', display: 'inline-block', boxShadow: '0 4px 12px rgba(38,5,252,0.2)' }}>
                  Start Your Canada PR Journey
               </a>
            </div>
         </>
      )
   },
   {
      id: 'ExpressEntry',
      label: 'Express Entry',
      title: 'Express Entry',
      items: ['Profile creation & optimization', 'CRS score improvement strategies', 'Documentation & submission', 'Post-ITA support']
   },
   {
      id: 'PNP',
      label: 'PNP (Provincial Nominee Program)',
      title: 'PNP (Provincial Nominee Program)',
      items: ['Province selection guidance', 'Application filing', 'Job-linked PNP assistance', 'Documentation review']
   },
   {
      id: 'StudentVisa',
      label: 'Student Visa for Canada',
      title: 'Student Visa for Canada',
      items: ['University selection', 'SOP & application assistance', 'Visa filing & documentation', 'Financial guidance']
   },
   {
      id: 'SpousePermit',
      label: 'Spouse Open Work Permit',
      title: 'Spouse Open Work Permit',
      items: ['Eligibility assessment', 'Application filing', 'Documentation support', 'Post-approval guidance']
   },
   {
      id: 'VisitorVisa',
      label: 'Visitor Visa (TRV)',
      title: 'Visitor Visa (Temporary Resident Visa)',
      items: ['Purpose-based application strategy', 'Documentation & cover letter', 'Visa filing support', 'Refusal reapplication guidance']
   },
   {
      id: 'WorkPermit',
      label: 'Work Permit (Employer-Specific)',
      title: 'Work Permit (Employer-Specific)',
      items: ['LMIA guidance', 'Job-based application filing', 'Documentation support', 'Employer coordination']
   },
   {
      id: 'PostGraduationWorkPermit',
      label: 'Post-Graduation Work Permit (PGWP)',
      title: 'Post-Graduation Work Permit (PGWP)',
      items: ['Eligibility check', 'Application filing', 'Documentation review', 'Transition to PR guidance']
   },
   {
      id: 'FamilySponsorship',
      label: 'Family Sponsorship',
      title: 'Family Sponsorship',
      items: ['Sponsor eligibility assessment', 'Application preparation', 'Documentation & submission', 'Case tracking support']
   },
   {
      id: 'CaregiverProgram',
      label: 'Caregiver Program',
      title: 'Caregiver Program',
      items: ['Eligibility evaluation', 'Job assistance guidance', 'Application filing', 'PR pathway support']
   }
];

const CanadaImmigrationTab = () => {
   const [activeImmigTab, setActiveImmigTab] = useState('PRCanada');

   const showImmig = useCallback((serviceName) => {
      setActiveImmigTab(serviceName);
   }, []);

   return (
      <div className="immig-v-tabs">
         <style>{`
        .immig-v-tabs {
          display: flex;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          border: 1px solid #e0e0e0;
          background-color: #fff;
          min-height: auto;
          max-width: 1000px;
          margin: 10px auto;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }
        .immig-tab-list {
          flex: 30%;
          background-color: #f8f9fa;
          border-right: 1px solid #eee;
          display: flex;
          flex-direction: column;
          padding: 15px 12px;
          gap: 6px;
        }
        .immig-tab-btn {
          padding: 14px 20px;
          border: none;
          outline: none;
          background: none;
          cursor: pointer;
          text-align: center;
          color: #444;
          font-size: 15px;
          font-weight: 600;
          transition: all 0.25s ease-in-out;
          border-radius: 50px;
          border-bottom: 1px solid #f0f0f0;
        }
        .immig-tab-btn:hover { 
          background-color: #f1f5f9; 
          color: #2605fc; 
        }
        .immig-tab-btn.active {
          background-color: #2605fc;
          color: white !important;
          font-weight: bold;
          box-shadow: 0 4px 12px rgba(38, 5, 252, 0.25);
          border-bottom: 1px solid #2605fc;
        }
        .immig-tab-content-area {
          flex: 70%;
          padding: 35px;
          background-color: #ffffff;
        }
        .immig-content {
          display: none;
          animation: slideIn 0.3s ease-out;
        }
        .immig-content.active { display: block; }
        .immig-title {
          font-size: 22px;
          color: #000;
          margin-bottom: 20px;
          font-weight: bold;
          border-bottom: 2px solid #f0f0f0;
          padding-bottom: 10px;
        }
        .service-list {
          list-style: none;
          padding: 0;
        }
        .service-list li {
          padding: 8px 0;
          display: flex;
          align-items: flex-start;
          font-size: 16px;
          color: #333;
          line-height: 1.5;
        }
        .service-list li::before {
          content: "✓";
          color: #c5202f;
          font-weight: bold;
          margin-right: 12px;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(15px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @media screen and (max-width: 768px) {
          .immig-v-tabs { flex-direction: column; height: auto; }
          .immig-tab-list { flex: 100%; padding: 12px; }
          .immig-tab-btn { text-align: center; padding: 12px; }
        }
      `}</style>

         <div className="immig-tab-list">
            {IMMIGRATION_SERVICES.map((service) => (
               <button
                  key={service.id}
                  className={`immig-tab-btn ${activeImmigTab === service.id ? 'active' : ''}`}
                  onClick={() => showImmig(service.id)}
               >
                  {service.label}
               </button>
            ))}
         </div>

         <div className="immig-tab-content-area">
            {IMMIGRATION_SERVICES.map((service) => (
               <div
                  key={service.id}
                  className={`immig-content ${activeImmigTab === service.id ? 'active' : ''}`}
               >
                  <div className="immig-title">{service.title}</div>

                  {service.isCustomContent ? (
                     <div className="service-list">
                        {service.content}
                     </div>
                  ) : (
                     <ul className="service-list">
                        {service.items?.map((item, index) => (
                           <li key={index}>{item}</li>
                        ))}
                     </ul>
                  )}
               </div>
            ))}
         </div>
      </div>
   );
};

export default CanadaImmigrationTab;