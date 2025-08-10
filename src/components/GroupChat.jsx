import { useState, useEffect, useRef } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";

export default function GroupChat({ groupId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  // Fetch messages in real-time
  useEffect(() => {
    const messagesRef = collection(db, "groups", groupId, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [groupId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) {
      alert("Please sign in first");
      return;
    }
    if (!text.trim()) return;

    await addDoc(collection(db, "groups", groupId, "messages"), {
      senderId: auth.currentUser.uid,
      senderName: auth.currentUser.displayName || "Anonymous",
      text: text.trim(),
      createdAt: serverTimestamp()
    });

    setText("");
  };

  return (
    <div style={{ borderTop: "1px solid #ccc", marginTop: 10, paddingTop: 10 }}>
      <h3>Group Chat</h3>
      <div style={{ maxHeight: "300px", overflowY: "auto", marginBottom: 10 }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ margin: "5px 0" }}>
            <strong>{msg.senderName}:</strong> {msg.text}
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>
      <form onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "80%" }}
        />
        <button type="submit" style={{ width: "18%" }}>Send</button>
      </form>
    </div>
  );
}
