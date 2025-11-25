"use client";
import React, { useState } from 'react';
import { User, Bell, Shield, LogOut } from 'lucide-react';

export default function SettingsPage({ onLogout }) {
  return (
    <div className="p-4 lg:p-12 max-w-4xl mx-auto animate-fadeIn pb-24 lg:pb-12">
      <h2 className="text-3xl font-light text-white mb-2">Settings</h2>
      <p className="text-gray-400 text-sm mb-10">Manage your profile, preferences, and subscription.</p>
      <div className="space-y-8">
        <section className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6 md:p-8">
          <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
            <User size={20} className="text-[#aebf96]" /> Profile Information
          </h3>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-gray-800 border-2 border-[#aebf96] flex items-center justify-center text-2xl text-[#aebf96]">AT</div>
              <button className="text-xs text-[#aebf96] hover:text-white transition-colors">Change Avatar</button>
            </div>
            <div className="flex-1 w-full space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase tracking-wider">First Name</label>
                  <input type="text" defaultValue="Andrew" className="w-full bg-[#121212] border border-gray-800 rounded px-3 py-2 text-white focus:border-[#aebf96] focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase tracking-wider">Last Name</label>
                  <input type="text" defaultValue="Thomas" className="w-full bg-[#121212] border border-gray-800 rounded px-3 py-2 text-white focus:border-[#aebf96] focus:outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-500 uppercase tracking-wider">Email Address</label>
                <input type="email" defaultValue="andrew.thomas@structura.io" className="w-full bg-[#121212] border border-gray-800 rounded px-3 py-2 text-white focus:border-[#aebf96] focus:outline-none" />
              </div>
              <div className="pt-2">
                 <button className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded text-sm transition-colors border border-white/10">Update Profile</button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6 md:p-8">
          <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
            <Bell size={20} className="text-[#aebf96]" /> Notifications
          </h3>
          <div className="space-y-4">
             <ToggleRow label="Email digest of new designs" description="Receive a weekly summary of new premium assets." defaultChecked={true} />
             <ToggleRow label="Community mentions" description="Get notified when someone tags you in chat." defaultChecked={true} />
             <ToggleRow label="Product updates" description="News about Structura platform features." defaultChecked={false} />
          </div>
        </section>
        <section className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6 md:p-8">
          <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
            <Shield size={20} className="text-[#aebf96]" /> Security
          </h3>
          <div className="flex items-center justify-between p-4 bg-[#121212] rounded-lg border border-white/5">
            <div>
              <div className="text-sm font-medium text-white">Two-Factor Authentication</div>
              <div className="text-xs text-gray-500 mt-1">Add an extra layer of security to your account.</div>
            </div>
            <button className="text-[#aebf96] text-sm hover:underline">Enable</button>
          </div>
        </section>

        {/* Mobile Logout Button */}
        <button 
          onClick={onLogout}
          className="lg:hidden w-full flex items-center justify-center p-3 rounded-xl bg-red-900/20 text-red-400 hover:bg-red-900/30 transition-colors border border-red-900/30"
        >
          <LogOut size={20} />
          <span className="ml-3 font-medium">Log out</span>
        </button>
      </div>
    </div>
  );
}

function ToggleRow({ label, description, defaultChecked }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <div className="text-sm text-gray-200">{label}</div>
        <div className="text-xs text-gray-500">{description}</div>
      </div>
      <button 
        onClick={() => setChecked(!checked)}
        className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${checked ? 'bg-[#aebf96]' : 'bg-gray-700'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-black rounded-full transition-all duration-200 ${checked ? 'left-7' : 'left-1'}`} />
      </button>
    </div>
  );
}
