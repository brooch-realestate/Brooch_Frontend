'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';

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

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  unreadCount: number;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (id: string) => void;
}

export default function NotificationModal({
  isOpen,
  onClose,
  notifications,
  unreadCount,
  onMarkAllAsRead,
  onDeleteNotification,
}: NotificationModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNotificationClick = (notificationId: string, link: string) => {
    // Mark as read when clicked
    onDeleteNotification(notificationId);
    onClose();
    // Navigation will happen via Link component
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal - Slides in from right on desktop, full screen on mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[480px] lg:w-[600px] bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Notifications</h2>
            {unreadCount > 0 && (
              <span className="bg-primary-500 text-white text-sm font-medium px-2.5 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Mark all as read */}
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                className="text-sm text-primary-500 font-medium hover:text-primary-700 transition-colors"
              >
                Mark all as read
              </button>
            )}

            {/* Close button */}
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close notifications"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="h-[calc(100%-73px)] overflow-y-auto">
          {notifications.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`relative px-6 py-4 hover:bg-gray-50 transition-colors ${
                    !notification.isRead ? 'bg-gray-50/50' : ''
                  }`}
                >
                  <Link
                    href={notification.link}
                    onClick={() => handleNotificationClick(notification.id, notification.link)}
                    className="flex gap-4 pr-8"
                  >
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 ${notification.iconBgColor} rounded-full flex items-center justify-center`}>
                      <Image
                        src={notification.icon}
                        alt=""
                        width={24}
                        height={24}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!notification.isRead ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {notification.date}
                      </p>
                    </div>
                  </Link>

                  {/* Delete button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onDeleteNotification(notification.id);
                    }}
                    className="absolute top-4 right-6 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Delete notification"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Image
                  src="/notification.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="opacity-50"
                />
              </div>
              <p className="text-gray-900 font-medium mb-1">No notifications</p>
              <p className="text-sm text-gray-500">You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
