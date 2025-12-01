'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import NotificationDropdown from '@/components/notifications/NotificationDropdown';
import NotificationModal from '@/components/notifications/NotificationModal';
import notificationsData from '@/data/notifications.json';

interface Notification {
  id: string;
  type: string;
  icon: string;
  iconBgColor: string;
  title: string;
  date: string;
  timestamp: string;
  isRead: boolean;
  link: string;
}

interface RegisteredNavbarProps {
  user: {
    name: string;
    email?: string;
    avatar?: string;
    initials?: string;
  };
  messageCount?: number;
}

export default function RegisteredNavbar({ 
  user, 
  messageCount = 0 
}: RegisteredNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(notificationsData);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        notificationRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  const handleNotificationClick = () => {
    setShowDropdown(false);
    setShowModal(true);
  };

  const handleMarkAllAsRead = async () => {
    try {
      await fetch('/api/notifications/mark-all-read', {
        method: 'POST',
      });
      
      setNotifications(prev =>
        prev.map(n => ({ ...n, isRead: true }))
      );
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };

  const handleDeleteNotification = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}`, {
        method: 'DELETE',
      });
      
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  // Generate initials from name if not provided
  const getInitials = () => {
    if (user.initials) return user.initials;
    const names = user.name.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }
    return user.name.substring(0, 2).toUpperCase();
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image 
                src="/Brooch logo.png" 
                alt="Brooch Logo" 
                width={120} 
                height={40}
                className="h-10 md:h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links - Center */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/buy" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Buy
            </Link>
            <Link 
              href="/rent" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Rent
            </Link>
            <Link 
              href="/list" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              List
            </Link>
            <Link 
              href="/about" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              About Us
            </Link>
            <Link 
              href="/services" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Services
            </Link>
          </div>

          {/* Desktop Right Section - Icons & User */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Notifications Icon */}
            <div 
              ref={notificationRef}
              className="relative"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <button
                onClick={handleNotificationClick}
                className="relative p-2 hover:opacity-80 transition-opacity"
                aria-label="Notifications"
              >
                <Image 
                  src="/notification.svg" 
                  alt="Notifications" 
                  width={24} 
                  height={24}
                  className="w-6 h-6"
                />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Dropdown Preview */}
              {showDropdown && (
                <div ref={dropdownRef}>
                  <NotificationDropdown
                    notifications={notifications}
                    unreadCount={unreadCount}
                    onViewAll={handleNotificationClick}
                  />
                </div>
              )}
            </div>

            {/* Chat Icon */}
            <Link 
              href="/messages" 
              className="relative p-2 hover:opacity-80 transition-opacity"
              aria-label="Messages"
            >
              <Image 
                src="/chat-purple.svg" 
                alt="Messages" 
                width={24} 
                height={24}
                className="w-6 h-6"
              />
              {messageCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </Link>

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                aria-label="User menu"
              >
                {/* User Avatar */}
                <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold text-sm overflow-hidden">
                  {user.avatar ? (
                    <Image 
                      src={user.avatar} 
                      alt={user.name} 
                      width={40} 
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{getInitials()}</span>
                  )}
                </div>

                {/* User Name */}
                <span className="text-gray-900 font-medium text-sm max-w-[120px] truncate">
                  {user.name}
                </span>

                {/* Dropdown Arrow */}
                <Image 
                  src="/dropdown.svg" 
                  alt="" 
                  width={16} 
                  height={16}
                  className={`w-4 h-4 transition-transform ${isUserDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    {user.email && (
                      <p className="text-xs text-gray-500 truncate mt-1">{user.email}</p>
                    )}
                  </div>
                  
                  <Link 
                    href="/dashboard" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsUserDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    href="/profile" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsUserDropdownOpen(false)}
                  >
                    Profile Settings
                  </Link>
                  <Link 
                    href="/my-properties" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsUserDropdownOpen(false)}
                  >
                    My Properties
                  </Link>
                  <Link 
                    href="/favorites" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsUserDropdownOpen(false)}
                  >
                    Saved Properties
                  </Link>
                  
                  <div className="border-t border-gray-100 mt-2 pt-2">
                    <button 
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        // Sign out logic will be handled by parent component
                        window.location.href = '/api/auth/signout';
                      }}
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary-500 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {/* User Info Section - Mobile */}
            <div className="flex items-center space-x-3 px-3 py-3 bg-gray-50 rounded-lg mb-4">
              <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold overflow-hidden">
                {user.avatar ? (
                  <Image 
                    src={user.avatar} 
                    alt={user.name} 
                    width={48} 
                    height={48}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{getInitials()}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                {user.email && (
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                )}
              </div>
            </div>

            {/* Navigation Links */}
            <Link 
              href="/buy" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Buy
            </Link>
            <Link 
              href="/rent" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Rent
            </Link>
            <Link 
              href="/list" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              List
            </Link>
            <Link 
              href="/about" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link 
              href="/services" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link>

            {/* Quick Actions - Mobile */}
            <div className="pt-4 space-y-2 border-t border-gray-200">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setShowModal(true);
                }}
                className="flex items-center justify-between w-full px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              >
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <span className="bg-primary-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>
              <Link 
                href="/messages" 
                className="flex items-center justify-between px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>Messages</span>
                {messageCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    {messageCount}
                  </span>
                )}
              </Link>
              <Link 
                href="/dashboard" 
                className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                href="/profile" 
                className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Profile Settings
              </Link>
              <button 
                className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md font-medium transition-colors"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.location.href = '/api/auth/signout';
                }}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Modal */}
      <NotificationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAllAsRead={handleMarkAllAsRead}
        onDeleteNotification={handleDeleteNotification}
      />
    </nav>
  );
}
