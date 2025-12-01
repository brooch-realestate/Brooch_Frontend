'use client';

import Image from 'next/image';
import Link from 'next/link';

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

interface NotificationDropdownProps {
  notifications: Notification[];
  unreadCount: number;
  onViewAll: () => void;
}

export default function NotificationDropdown({ 
  notifications, 
  unreadCount,
  onViewAll 
}: NotificationDropdownProps) {
  // Show only first 3 unread notifications in preview
  const previewNotifications = notifications
    .filter(n => !n.isRead)
    .slice(0, 3);

  return (
    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-primary-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
      </div>

      {/* Preview List */}
      <div className="max-h-96 overflow-y-auto">
        {previewNotifications.length > 0 ? (
          <>
            {previewNotifications.map((notification) => (
              <Link
                key={notification.id}
                href={notification.link}
                className="block px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
              >
                <div className="flex gap-3">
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
                    <p className="text-sm text-gray-900 line-clamp-2">
                      {notification.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {notification.date}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
            
            {/* View All Button */}
            <button
              onClick={onViewAll}
              className="w-full px-4 py-3 text-sm text-primary-500 font-medium hover:bg-gray-50 transition-colors text-center"
            >
              View All Notifications
            </button>
          </>
        ) : (
          <div className="px-4 py-8 text-center text-gray-500">
            <p className="text-sm">No new notifications</p>
          </div>
        )}
      </div>
    </div>
  );
}
