import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import * as geofire from 'geofire-common';

export default function Chat({ topic, user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [cell, setCell] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      const geohashCell = geofire.geohashForLocation([latitude, longitude]).substring(0, 5);
      setCell(geohashCell);

      const messagesRef = collection(db, 'topics', topic, 'chats', geohashCell, 'messages');
      const q = query(messagesRef, orderBy('timestamp', 'asc'));

      return onSnapshot(q, snap => {
        setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
    });
  }, [topic]);

  async function sendMessage(e) {
    e.preventDefault();
    if (!input.trim() || !cell) return;

    const messagesRef = collection(db, 'topics', topic, 'chats', cell, 'messages');
    await addDoc(messagesRef, {
      text: input,
      senderId: user.uid,
      displayName: user.displayName || 'Anonymous',
      timestamp: serverTimestamp()
    });

    setInput('');
  }

  return (
    <div className="flex flex-col h-screen bg-base-200">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map(m => (
          <div key={m.id} className="mb-2">
            <span className="font-bold">{m.displayName}: </span>
            <span>{m.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="p-4 flex gap-2 bg-base-300">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
          className="input input-bordered flex-1"
        />
        <button className="btn btn-primary" type="submit">Send</button>
      </form>
    </div>
  );
}
