import React from 'react';
import Home from './pages/home/Home';
import HeaderTopStrip from './components/layout/headerTopStrip/HeaderTopStrip';
import Header from './components/layout/mainHeader/HeaderMain';
import Footer from './components/layout/footer/Footer';
import Navbar from './components/layout/navbar/Navbar';
import MobileBottomNav from './components/layout/bottomNav/BottomNav'; // ✅ Add this import

function App() {
  return (
    // Add padding-bottom to prevent content behind bottom nav
    <div className="pb-14">
      {/* 🔹 Non-sticky top strip */}
      <HeaderTopStrip />

      {/* 🔹 Sticky header and navbar on all screen sizes */}
      <div className="sticky top-0 z-50 bg-white shadow">
        <Header />
        <Navbar />
      </div>

      {/* 🔹 Main content */}
      <Home />
      <Footer />

      {/* 🔹 Mobile Bottom Navigation (only on small screens) */}
      <MobileBottomNav />
    </div>
  );
}

export default App;
