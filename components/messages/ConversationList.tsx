'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Conversation {
  id: string;
  agentName: string;
  agentAvatar: string;
  agentRole?: string;
  agentCompany?: string;
  propertyTitle: string;
  propertyId: string;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
  isCompany: boolean;
  avatarColor?: string;
}

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversationId: string;
  onSelectConversation: (id: string) => void;
}

export default function ConversationList({
  conversations,
  selectedConversationId,
  onSelectConversation,
}: ConversationListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const getTimeDisplay = (timestamp: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    // Show relative time for recent messages (< 1 hour)
    if (diffMins < 60) {
      return `${diffMins}m`;
    }
    // Show hours for messages within today
    else if (diffHours < 24) {
      return `${diffHours}h`;
    }
    // Show days for messages within a week
    else if (diffDays < 7) {
      return `${diffDays}d`;
    }
    // Show full timestamp for older messages
    else {
      return timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getAvatarDisplay = (conversation: Conversation) => {
    if (conversation.isCompany || conversation.agentAvatar.includes('.svg')) {
      return (
        <div className="relative w-12 h-12 flex-shrink-0">
          <Image
            src={conversation.agentAvatar}
            alt={conversation.agentName}
            width={48}
            height={48}
            className="rounded-full"
          />
        </div>
      );
    }

    if (conversation.agentAvatar.includes('.png') || conversation.agentAvatar.includes('.jpg')) {
      return (
        <div className="relative w-12 h-12 flex-shrink-0 rounded-full overflow-hidden">
          <Image
            src={conversation.agentAvatar}
            alt={conversation.agentName}
            fill
            className="object-cover"
          />
        </div>
      );
    }

    // Fallback to initials
    const initials = conversation.agentName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const bgColor = conversation.avatarColor === 'gold' 
      ? 'bg-amber-500' 
      : conversation.avatarColor === 'teal'
      ? 'bg-teal-600'
      : 'bg-cyan-400';

    return (
      <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}>
        {initials}
      </div>
    );
  };

  const filteredConversations = conversations.filter(conv =>
    conv.agentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-4 text-sm">
          <a href="/" className="text-gray-600 hover:text-gray-900">
            Home
          </a>
          <Image
            src="/right-arrow-black.svg"
            alt=""
            width={12}
            height={12}
          />
          <span className="text-primary-500 font-medium">Messages</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">Messages</h1>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <Image
              src="/location-04.svg"
              alt="Search"
              width={20}
              height={20}
              className="opacity-40"
            />
          </div>
          <input
            type="text"
            placeholder="Search Messages"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            No conversations found
          </div>
        ) : (
          filteredConversations.map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => onSelectConversation(conversation.id)}
              className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                selectedConversationId === conversation.id ? 'bg-gray-50' : ''
              }`}
            >
              {getAvatarDisplay(conversation)}

              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 text-sm">
                    {conversation.agentName}
                  </h3>
                  <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                    {getTimeDisplay(conversation.timestamp)}
                  </span>
                </div>

                {conversation.agentRole && (
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    <span>{conversation.agentRole}</span>
                    {conversation.agentCompany && (
                      <>
                        <span>•</span>
                        <span>{conversation.agentCompany}</span>
                      </>
                    )}
                  </div>
                )}

                <p className="text-sm text-gray-600 truncate mb-1">
                  {conversation.lastMessage}
                </p>
              </div>

              {conversation.unreadCount > 0 && (
                <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                  {conversation.unreadCount}
                </div>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
