"use client";
import React, { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import AuthScreen from '@/components/AuthScreen';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#aebf96] selection:text-black">
      {isAuthenticated ? (
        <Dashboard onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <AuthScreen onLogin={() => setIsAuthenticated(true)} />
      )}
    </div>
  );
}
