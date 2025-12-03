'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import ChatDrawer from './ChatDrawer';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-blinkit-green text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all hover:scale-110 ${
          isOpen ? 'scale-0' : 'scale-100'
        }`}
        aria-label="Open chat"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Pulse Animation */}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-blinkit-yellow rounded-full animate-pulse" />
      </button>

      {/* Chat Drawer */}
      <ChatDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
