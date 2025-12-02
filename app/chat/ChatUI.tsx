"use client";
import React from 'react';
import MessageBubble from './MessageBubble';
import CartSelector from './CartSelector';
import ChatSidebar from './ChatSidebar';

export default function ChatUI() {
  return (
    <div style={{ display: 'flex', flex: 1 }}>
      <div style={{ width: 280, borderRight: '1px solid #eee' }}>
        <ChatSidebar />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, padding: 16 }}>
          <MessageBubble author="assistant" text="Hello! How can I help with your groceries?" />
        </div>
        <div style={{ padding: 12, borderTop: '1px solid #eee', display: 'flex', gap: 8 }}>
          <input style={{ flex: 1, padding: 8 }} placeholder="Type a message" />
          <CartSelector />
        </div>
      </div>
    </div>
  );
}
