"use client";
import React from 'react';

export default function MessageBubble({ author, text }: { author: string; text: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <strong>{author}</strong>
      <div style={{ background: '#f5f5f5', padding: 10, borderRadius: 8, marginTop: 4 }}>
        {text}
      </div>
    </div>
  );
}
