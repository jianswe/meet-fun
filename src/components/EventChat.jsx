import React, { useState, useEffect } from 'react';
import { sendMessage, listenToMessages } from '../services/chat';
import { useAuth } from '../contexts/AuthContext';

export default function EventChat({ eventId }) {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const unsubscribe = listenToMessages(eventId, setMessages);
    return unsubscribe;
  }, [eventId]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await sendMessage(eventId, currentUser.uid, text);
    setText('');
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="h-64 overflow-y-auto border-b mb-2">
        {messages.map((msg) => (
          <div key={msg.id} className={`my-1 ${msg.sentBy === currentUser.uid ? 'text-right' : 'text-left'}`}>
            <span className="inline-block px-3 py-1 rounded bg-gray-200">
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="flex mt-2">
        <input
          className="flex-1 border rounded px-2 py-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button className="ml-2 px-4 py-1 bg-blue-500 text-white rounded">Send</button>
      </form>
    </div>
  );
}
