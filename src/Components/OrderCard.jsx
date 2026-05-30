import React, { memo } from 'react';

const OrderCard = memo(({ product, currentTheme }) => {
   const { name, image, rating, description, currency, price } = product;
   const cardStyle = {
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
     border: `1px solid ${currentTheme.accentColor}`,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
      fontFamily: 'sans-serif',
   };

   return (
      <div style={cardStyle}>

         <div style={{ width: '100%', paddingTop: '75%', position: 'relative', backgroundColor: '#F9FAFB' }}>
            <img
               src={image}
               alt={name}
               style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
               loading="lazy"
            />
         </div>

         <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>

            <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '15px', fontWeight: '700', color: '#111827' }}>
               {name}
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '0.5rem' }}>
               <span style={{ color: '#F59E0B', fontSize: '14px' }}>★</span>
               <span style={{ fontSize: '12px', fontWeight: '600', color: '#4B5563' }}>{rating}</span>
            </div>

            <p style={{
               margin: 0,
               fontSize: '12px',
               color: '#6B7280',
               lineHeight: '1.4',
               flexGrow: 1,
               display: '-webkit-box',
               WebkitLineClamp: '3',
               WebkitBoxOrient: 'vertical',
               overflow: 'hidden'
            }}>
               {description}
            </p>

            <div style={{ marginTop: '1.25rem', display: 'block' }}>

               <div style={{ fontSize: '16px', fontWeight: '700', color: '#10B981', marginBottom: '4px' }}>
                  {currency} {price}
               </div>

               <div style={{ textAlign: 'right' }}>
                  <span
                     role="button"
                     tabIndex={0}
                     style={{
                        fontSize: '11px',
                        fontWeight: '600',
                        color: '#9F1239',
                        cursor: 'pointer',
                     }}
                  >
                     View details
                  </span>
               </div>

            </div>
         </div>
      </div>
   );
});

OrderCard.displayName = 'OrderCard';

export default OrderCard;