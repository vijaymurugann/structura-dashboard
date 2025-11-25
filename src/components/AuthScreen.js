"use client";
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function AuthScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen w-full flex items-stretch bg-black text-white font-sans">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2787&auto=format&fit=crop" 
            alt="Architectural background" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 mt-auto p-12 w-full max-w-2xl">
          <h2 className="text-3xl font-light tracking-tight text-white mb-4 leading-snug">
            {isLogin ? "Welcome back to excellence." : "Design your future, one blueprint at a time."}
          </h2>
          <p className="text-gray-300 text-lg font-light mb-8">
            {isLogin ? "Continue your journey with the community shaping tomorrow." : "Join a community of architects shaping tomorrow."}
          </p>
          <div className="text-[#aebf96] text-sm uppercase tracking-widest font-medium border-t border-white/10 pt-6 inline-block w-full">
            Structura — Your gateway to architectural excellence
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-black relative">
        <div className="w-full max-w-md space-y-8 animate-fadeIn">
          <div className="space-y-3">
            <h1 className="text-3xl font-normal tracking-tight">
              {isLogin ? "Log in to your account" : "Create your account"}
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              {isLogin ? "Enter your credentials to access your premium design resources." : "Join a network of visionaries and unlock premium design resources tailored for you."}
            </p>
          </div>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 block">Full name <span className="text-[#aebf96]">*</span></label>
                <input type="text" defaultValue="Andrew Thomas" className="w-full bg-[#121212] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#aebf96]" />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 block">Email address <span className="text-[#aebf96]">*</span></label>
              <input type="email" placeholder="e.g. andrew@example.com" className="w-full bg-[#121212] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#aebf96]" />
            </div>
            <div className={`grid grid-cols-1 ${!isLogin ? 'md:grid-cols-2' : ''} gap-4`}>
              <PasswordField label="Password" id="password" isLogin={isLogin} />
              {!isLogin && <PasswordField label="Confirm" id="confirm" isLogin={isLogin} />}
            </div>
            <button type="submit" className="w-full bg-[#aebf96] hover:bg-[#9aa885] text-black font-semibold py-3.5 rounded-lg transition-colors mt-2">
              {isLogin ? "Sign in" : "Create account"}
            </button>
            <div className="text-center text-sm text-gray-400">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-white hover:underline decoration-[#aebf96] underline-offset-4 font-medium">
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function PasswordField({ label, id, isLogin }) {
  const [show, setShow] = useState(false);
  return (
    <div className="space-y-2 w-full">
      <label className="text-sm font-medium text-gray-300 block">{label}</label>
      <div className="relative">
        <input type={show ? "text" : "password"} defaultValue="12345678" className="w-full bg-[#121212] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#aebf96] pr-10 tracking-widest" />
        <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
