import React, { memo } from 'react';

const THEME_CONFIGS = {
   ordered: {
      activeColor: '#2563EB',
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
         </svg>
      )
   },
   delivered: {
      activeColor: '#10B981',
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
         </svg>
      )
   },
   cancelled: {
      activeColor: '#F43F5E',
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
         </svg>
      )
   },
   default: { activeColor: '#374151', icon: null }
};

const TabInput = memo(({ label, statusKey, activeTab, setActiveTab }) => {
   const isChecked = activeTab === statusKey;
   const currentTheme = THEME_CONFIGS[statusKey] || THEME_CONFIGS.default;

   return (
      <label style={{
         display: 'inline-flex',
         flexDirection: 'column',
         alignItems: 'center',
         cursor: 'pointer',
         position: 'relative',
         paddingBottom: '14px',
         userSelect: 'none'
      }}>

         <input
            type="checkbox"
            checked={isChecked}
            onChange={() => setActiveTab(statusKey)}
            style={{ display: 'none' }}
         />

         <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '0 4px'
         }}>
            {currentTheme.icon}
            <span style={{
               fontSize: '15px',
               fontWeight: '600',
               color: isChecked ? '#111827' : '#9CA3AF',
               transition: 'color 0.2s'
            }}>
               {label}
            </span>
         </div>

         <div style={{
            position: 'absolute',
            bottom: '4px',
            left: '28px',
            width: 'calc(100% - 32px)',
            height: '3px',
            backgroundColor: currentTheme.activeColor,
            borderRadius: '2px',
            transform: isChecked ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left center',
            transition: 'transform 0.2s ease-in-out'
         }} />
      </label>
   );
});

TabInput.displayName = 'TabInput';
export default TabInput;