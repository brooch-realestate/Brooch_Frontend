'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Message {
  id: string;
  senderId: string;
  senderAvatar?: string;
  content: string;
  timestamp: Date;
  isCurrentUser: boolean;
}

interface Conversation {
  id: string;
  agentName: string;
  agentAvatar: string;
  propertyTitle: string;
  propertyId: string;
}

interface ChatViewProps {
  conversation: Conversation;
  messages: Message[];
  onBack: () => void;
  currentUserId: string;
}

export default function ChatView({
  conversation,
  messages,
  onBack,
  currentUserId,
}: ChatViewProps) {
  const [newMessage, setNewMessage] = useState('');
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Mock users for mentions
  const mockUsers = [
    { id: '1', name: 'Ade Johnson', avatar: '/Ade.png' },
    { id: '2', name: 'Brooch Realty', avatar: '/brooch-realty.svg' },
    { id: '3', name: 'Elmer Laverty', avatar: '/elmer-laverty.svg' },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setNewMessage(value);

    // Check for @ mention
    const lastAtIndex = value.lastIndexOf('@');
    if (lastAtIndex !== -1 && lastAtIndex === value.length - 1) {
      setShowMentions(true);
      setMentionQuery('');
    } else if (lastAtIndex !== -1) {
      const query = value.slice(lastAtIndex + 1);
      if (!query.includes(' ')) {
        setShowMentions(true);
        setMentionQuery(query);
      } else {
        setShowMentions(false);
      }
    } else {
      setShowMentions(false);
    }
  };

  const handleMentionSelect = (userName: string) => {
    const lastAtIndex = newMessage.lastIndexOf('@');
    const beforeMention = newMessage.slice(0, lastAtIndex);
    setNewMessage(`${beforeMention}@${userName} `);
    setShowMentions(false);
    textareaRef.current?.focus();
  };

  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(mentionQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    // TODO: Send message to backend
    console.log('Sending message:', {
      conversationId: conversation.id,
      propertyId: conversation.propertyId,
      message: newMessage,
      timestamp: new Date(),
    });

    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageTimeDisplay = (timestamp: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    // Show relative time for messages within an hour
    if (diffMins < 60) {
      return `${diffMins}m ago`;
    }
    // Show full time for older messages
    else {
      return timestamp.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="lg:hidden"
          >
            <Image
              src="/right-arrow-black.svg"
              alt="Back"
              width={16}
              height={16}
              className="rotate-180"
            />
          </button>

          <div className="relative w-10 h-10 flex-shrink-0">
            <Image
              src={conversation.agentAvatar}
              alt={conversation.agentName}
              width={40}
              height={40}
              className="rounded-full"
            />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">{conversation.agentName}</h2>
            <p className="text-sm text-gray-600">{conversation.propertyTitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/property-details/${conversation.propertyId}`}
            className="text-primary-500 text-sm font-medium hover:underline"
          >
            View Profile
          </Link>

          <div className="relative">
            <button
              onClick={() => setShowOptionsMenu(!showOptionsMenu)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Image
                src="/options-horzontal-icon.svg"
                alt="Options"
                width={24}
                height={24}
              />
            </button>

            {showOptionsMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                  View Property
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                  Mute Conversation
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50">
                  Delete Conversation
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500 text-sm">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isCurrentUser ? 'justify-end' : 'justify-start'}`}
            >
              {!message.isCurrentUser && (
                <div className="relative w-8 h-8 mr-2 flex-shrink-0">
                  <Image
                    src={message.senderAvatar || conversation.agentAvatar}
                    alt="Avatar"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </div>
              )}

              <div className={`max-w-[70%] ${message.isCurrentUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`px-4 py-2.5 rounded-lg ${
                    message.isCurrentUser
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">
                  {getMessageTimeDisplay(message.timestamp)}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="relative">
          {showMentions && filteredUsers.length > 0 && (
            <div className="absolute bottom-full left-0 mb-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-48 overflow-y-auto z-10">
              {filteredUsers.map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleMentionSelect(user.name)}
                  className="w-full px-4 py-2 flex items-center gap-2 hover:bg-gray-50 text-left"
                >
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <span className="text-sm text-gray-900">{user.name}</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-end gap-2">
            <div className="flex-1 bg-gray-50 rounded-lg border border-gray-200 flex items-center px-3 py-2">
              <button className="p-1">
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </button>
              <textarea
                ref={textareaRef}
                value={newMessage}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder="Type a message"
                rows={1}
                className="flex-1 bg-transparent border-none outline-none resize-none text-sm text-gray-900 placeholder:text-gray-400 px-2"
              />
            </div>

            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="p-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Image
                src="/send.svg"
                alt="Send"
                width={24}
                height={24}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
