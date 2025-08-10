import { db } from './firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';

export function sendMessage(eventId, userId, text) {
  const messagesRef = collection(db, 'events', eventId, 'chats');
  return addDoc(messagesRef, {
    text,
    sentBy: userId,
    sentAt: serverTimestamp()
  });
}

export function listenToMessages(eventId, callback) {
  const messagesRef = collection(db, 'events', eventId, 'chats');
  const q = query(messagesRef, orderBy('sentAt', 'asc'));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
}
