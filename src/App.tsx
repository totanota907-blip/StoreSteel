import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SplashScreen } from './components/SplashScreen';
import { HomeView } from './components/customer/HomeView';
import { CategoriesView } from './components/customer/CategoriesView';
import { ProductDetailModal } from './components/customer/ProductDetailModal';
import { CartCheckoutView } from './components/customer/CartCheckoutView';
import { OrderTrackingView } from './components/customer/OrderTrackingView';
import { ProfileView } from './components/customer/ProfileView';
import { WishlistView } from './components/customer/WishlistView';
import { SellerDashboard } from './components/seller/SellerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AIAssistantModal } from './components/AIAssistantModal';
import { LiveChatModal } from './components/LiveChatModal';
import { NotificationsModal } from './components/NotificationsModal';

const AppContent: React.FC = () => {
  const { role, activeTab } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onStart={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950 transition-colors">
      <div>
        <Header />

        <main className="max-w-7xl mx-auto px-4 pt-6">
          {role === 'customer' && (
            <>
              {activeTab === 'home' && <HomeView />}
              {activeTab === 'categories' && <CategoriesView />}
              {activeTab === 'cart' && <CartCheckoutView />}
              {activeTab === 'tracking' && <OrderTrackingView />}
              {activeTab === 'profile' && <ProfileView />}
              {activeTab === 'wishlist' && <WishlistView />}
            </>
          )}

          {role === 'seller' && <SellerDashboard />}

          {role === 'admin' && <AdminDashboard />}
        </main>
      </div>

      {/* Modals & Drawers */}
      <ProductDetailModal />
      <AIAssistantModal />
      <LiveChatModal />
      <NotificationsModal />

      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
