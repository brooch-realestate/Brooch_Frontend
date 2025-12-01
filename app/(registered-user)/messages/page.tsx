'use client';

import { useState } from 'react';
import RegisteredNavbar from '@/components/registered-user/RegisteredNavbar';
// import Footer from '@/components/landing/Footer';
import ConversationList from '@/components/messages/ConversationList';
import ChatView from '@/components/messages/ChatView';

export default function MessagesPage() {
  const mockUser = {
    name: "Aramide Lawal",
    email: "aramide@example.com",
  };

  const [selectedConversationId, setSelectedConversationId] = useState<string>('1');
  const [isMobileView, setIsMobileView] = useState(false);

  const mockConversations = [
    {
      id: '1',
      agentName: 'Brooch Realty',
      agentAvatar: '/brooch-realty.svg',
      agentRole: 'HR Manager',
      agentCompany: 'Grameenphone',
      propertyTitle: '3-Bedroom Apartment in Lekki',
      propertyId: '1',
      lastMessage: 'You: Thank you very much for your support...',
      timestamp: new Date(Date.now() - 12 * 60 * 1000), // 12 minutes ago
      unreadCount: 0,
      isCompany: true,
    },
    {
      id: '2',
      agentName: 'Ade Johnson',
      agentAvatar: '/Ade.png',
      agentRole: 'Property Agent',
      propertyTitle: 'Luxury Villa in Ikoyi',
      propertyId: '3',
      lastMessage: 'Yes, the apartment is still available for viewing.',
      timestamp: new Date(Date.now() - 12 * 60 * 1000),
      unreadCount: 0,
      isCompany: false,
    },
    {
      id: '3',
      agentName: 'Elmer Laverty',
      agentAvatar: '/elmer-laverty.svg',
      agentRole: 'Real Estate Consultant',
      propertyTitle: 'Land in Port Harcourt',
      propertyId: '5',
      lastMessage: 'Can you confirm if the land in Port Harcourt is 600sqm?',
      timestamp: new Date(Date.now() - 12 * 60 * 1000),
      unreadCount: 0,
      isCompany: false,
    },
    {
      id: '4',
      agentName: 'Elmer Laverty',
      agentAvatar: '/elmer-laverty.svg',
      agentRole: 'Real Estate Consultant',
      propertyTitle: 'Office Space in Victoria Island',
      propertyId: '6',
      lastMessage: 'Haha oh man 🔥',
      timestamp: new Date(Date.now() - 12 * 60 * 1000),
      unreadCount: 0,
      isCompany: false,
      avatarColor: 'gold',
    },
  ];

  const mockMessages = {
    '1': [
      {
        id: '1',
        senderId: 'user',
        content: 'Hello, is this apartment still available?',
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        isCurrentUser: true,
      },
      {
        id: '2',
        senderId: 'agent-1',
        senderAvatar: '/brooch-realty.svg',
        content: "Yes, it's still available. Would you like to schedule a viewing this weekend?",
        timestamp: new Date(Date.now() - 55 * 60 * 1000),
        isCurrentUser: false,
      },
      {
        id: '3',
        senderId: 'user',
        content: 'Saturday works. Can you share the exact location?',
        timestamp: new Date(Date.now() - 50 * 60 * 1000),
        isCurrentUser: true,
      },
      {
        id: '4',
        senderId: 'agent-1',
        senderAvatar: '/brooch-realty.svg',
        content: "Yes, that's possible. We have a 2PM slot available. Does that work for you?",
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        isCurrentUser: false,
      },
      {
        id: '5',
        senderId: 'agent-1',
        senderAvatar: '/brooch-realty.svg',
        content: "Here's the location pin: [Google Maps Link]",
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        isCurrentUser: false,
      },
      {
        id: '6',
        senderId: 'user',
        content: 'Thanks. Is there parking available?',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        isCurrentUser: true,
      },
      {
        id: '7',
        senderId: 'agent-1',
        senderAvatar: '/brooch-realty.svg',
        content: 'Yes, the compound has space for up to 4 cars.',
        timestamp: new Date(Date.now() - 25 * 60 * 1000),
        isCurrentUser: false,
      },
      {
        id: '8',
        senderId: 'user',
        content: 'Great, see you on Saturday.',
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
        isCurrentUser: true,
      },
    ],
    '2': [],
    '3': [],
    '4': [],
  };

  const selectedConversation = mockConversations.find(c => c.id === selectedConversationId);
  const messages = mockMessages[selectedConversationId as keyof typeof mockMessages] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <RegisteredNavbar 
        user={mockUser}
        notificationCount={3}
        messageCount={5}
      />
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden h-[calc(100vh-180px)]">
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] h-full">
            {/* Conversation List - Left Sidebar */}
            <div className={`${isMobileView && selectedConversationId ? 'hidden lg:block' : 'block'} border-r border-gray-200`}>
              <ConversationList
                conversations={mockConversations}
                selectedConversationId={selectedConversationId}
                onSelectConversation={(id) => {
                  setSelectedConversationId(id);
                  setIsMobileView(true);
                }}
              />
            </div>

            {/* Chat View - Right Panel */}
            <div className={`${!selectedConversationId && !isMobileView ? 'hidden lg:block' : 'block'}`}>
              {selectedConversation ? (
                <ChatView
                  conversation={selectedConversation}
                  messages={messages}
                  onBack={() => setIsMobileView(false)}
                  currentUserId="user"
                />
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500">
                  Select a conversation to start messaging
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
}
