import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { geohashForLocation } from 'geofire-common';
import { db } from '../firebase';

export async function createEvent({ title, description, date, groupId, lat, lng, userId }) {
  const geohash = geohashForLocation([lat, lng]);

  return await addDoc(collection(db, 'groupEvents'), {
    title,
    description,
    groupId,
    date,
    location: { lat, lng },
    geohash,
    createdBy: userId,
    createdAt: serverTimestamp(),
  });
}
