'use client';

import React from 'react';
import Navbar from '@/components/NavbarVidyatraa';
import Footer from '@/components/FooterVidyatraa';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#173321] font-sans selection:bg-[#0f5d3b]/15 selection:text-[#0f5d3b]">
      <Navbar />
      <main className="flex-grow flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
