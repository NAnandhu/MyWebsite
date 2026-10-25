import React from 'react';
import Navbar from './Navbar';
// import Footer from './footer'

const Layout = ({ children }) => {
  return (
    <>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.12),_transparent_25%)]" />

        <div className="relative z-10">
          <Navbar />
          <main className="flex-1 pb-16">{children}</main>
        </div>
      </div>
    </>
  );
};

export default Layout;