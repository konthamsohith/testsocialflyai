'use client';

import { useState } from 'react';
import Image from 'next/image';
import NotificationsPopup from './NotificationsPopup';
import ProfilePopup from './ProfilePopup';

interface HeaderProps {
  title?: string;
}

export default function Header({ title = 'Dashboard' }: HeaderProps) {
  const [selectedAccount, setSelectedAccount] = useState('My Brand');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="h-20 bg-white fixed top-0 right-0 left-64 z-50 font-inter">
      <div className="h-full px-8 flex items-center justify-between gap-6">

        {/* Left Section: Account Selector (Brand) - now dominant on left */}
        <div className="w-64">
          <button className="flex items-center gap-3 px-1 py-2 bg-transparent hover:bg-slate-50 rounded-xl transition-colors text-left group">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
              <span className="font-bold text-sm">MB</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wide">Workspace</p>
              <p className="text-sm font-bold text-slate-900 truncate">My Brand</p>
            </div>

          </button>
        </div>

        {/* Center Section: Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search for insights, hashtags, or posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-50 relative transition-colors ${isNotificationsOpen ? 'bg-slate-50' : ''}`}
            >
              <div className="w-6 h-6 relative">
                <Image
                  src="/assets/inappicons/notifications.svg"
                  alt="Notifications"
                  fill
                  className="object-contain"
                />
              </div>
              {/* Notification Dot - positioned relative to button */}
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <NotificationsPopup isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />
          </div>

          <div className="w-px h-8 bg-slate-200 mx-1"></div>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className={`w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 transition-colors ${isProfileOpen ? 'border-primary' : 'border-white'} shadow-sm`}>
                <Image
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=faces"
                  alt="Profile"
                  width={40}
                  height={40}
                />
              </div>
            </button>
            <ProfilePopup isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
          </div>
        </div>
      </div>
    </header>
  );
}
