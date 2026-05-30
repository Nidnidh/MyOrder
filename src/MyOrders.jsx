import React, { useState } from 'react';
import OrderCard from './Components/OrderCard';
import TabInput from './Components/TabInput';


const ORDERS_DATA = [
   { "id": "order_001", "status": "ordered", "name": "Espresso", "description": "Espresso is a concentrated form of coffee produced by forcing hot water.", "rating": 4.9, "price": 189, "currency": "Rs.", "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400" },
   { "id": "order_002", "status": "ordered", "name": "Espresso", "description": "Espresso is a concentrated form of coffee produced by forcing hot water.", "rating": 4.9, "price": 189, "currency": "Rs.", "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" },
   { "id": "order_003", "status": "ordered", "name": "Espresso", "description": "Espresso is a concentrated form of coffee produced by forcing hot water.", "rating": 4.9, "price": 189, "currency": "Rs.", "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400" },
   { "id": "order_004", "status": "delivered", "name": "Espresso", "description": "Espresso is a concentrated form of coffee produced by forcing hot water.", "rating": 4.9, "price": 189, "currency": "Rs.", "image": "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400" },
   { "id": "order_005", "status": "delivered", "name": "Espresso", "description": "Espresso is a concentrated form of coffee produced by forcing hot water.", "rating": 4.9, "price": 189, "currency": "Rs.", "image": "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400" },
   { "id": "order_006", "status": "cancelled", "name": "Espresso", "description": "Espresso is a concentrated form of coffee produced by forcing hot water.", "rating": 4.9, "price": 189, "currency": "Rs.", "image": "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400" }
];

export default function MyOrders() {
   const [activeTab, setActiveTab] = useState('ordered');


   const filteredOrders = ORDERS_DATA.filter(order => order.status === activeTab);


   const getFigmaTheme = () => {
      switch (activeTab) {
         case 'ordered':
            return { bgPosition: 'left center', overlayColor: 'rgba(59, 130, 246, 0.25)', accentColor: '#2563EB', badgeBg: '#EFF6FF', badgeText: '#1E40AF' };
         case 'delivered':
            return { bgPosition: 'center center', overlayColor: 'rgba(16, 185, 129, 0.25)', accentColor: '#10B981', badgeBg: '#ECFDF5', badgeText: '#065F46' };
         case 'cancelled':
            return { bgPosition: 'right center', overlayColor: 'rgba(244, 63, 94, 0.25)', accentColor: '#F43F5E', badgeBg: '#FFF1F2', badgeText: '#9F1239' };
         default:
            return { bgPosition: 'left center', overlayColor: 'transparent', accentColor: '#333' };
      }
   };

   const currentTheme = getFigmaTheme();

   return (
      <div style={{ backgroundColor: '#F5F5F5', minHeight: '100vh', width: '100%', paddingBottom: '3rem', fontFamily: 'sans-serif' }}>

         <div style={{
            width: '100%', height: '240px', position: 'relative',
            backgroundImage: "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600')",
            backgroundSize: 'cover', backgroundPosition: currentTheme.bgPosition,
            transition: 'background-position 0.5s ease-in-out'
         }}>
            <div style={{ position: 'absolute', inset: 0, backgroundColor: currentTheme.overlayColor, transition: 'background-color 0.5s ease' }} />


            <div style={{
               position: 'absolute',
               maxWidth: '1140px',
               width: '100%',
               left: '50%',
               transform: 'translateX(-50%)',
               top: '24px',
               padding: '0 2rem',
               boxSizing: 'border-box',
               fontSize: '14px',
               fontWeight: '500',
               color: 'rgba(255, 255, 255, 0.8)',
               display: 'flex',
               alignItems: 'center',
               gap: '6px',
               userSelect: 'none',
               zIndex: 40
            }}>
               <span style={{ color: '#FFFFFF', cursor: 'pointer' }}>Home</span>
               <span style={{ opacity: 0.6, color: '#FFFFFF' }}>&gt;</span>
               <span style={{ opacity: 0.9, color: '#5f88e2' }}>My Orders</span>
            </div>
         </div>

         <div style={{
            maxWidth: '1140px', margin: '-5rem auto 0 auto', backgroundColor: '#FFFFFF',
            borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
            position: 'relative', zIndex: 30, padding: '2rem'
         }}>


            <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid #E5E7EB', marginBottom: '2rem' }}>
               <TabInput label="Ordered" statusKey="ordered" activeTab={activeTab} setActiveTab={setActiveTab} />
               <TabInput label="Delivered" statusKey="delivered" activeTab={activeTab} setActiveTab={setActiveTab} />
               <TabInput label="Cancelled" statusKey="cancelled" activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>


            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '2rem' }}>
               {filteredOrders.map((product) => (
                  <OrderCard
                     key={product.id}
                     product={product}
                     currentTheme={currentTheme}
                  />
               ))}
            </div>

         </div>
      </div>
   );
}