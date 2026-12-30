import { db } from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
} from 'firebase/firestore';
import { Channel } from './types';
import { DEFAULT_CHANNELS } from './constants';

// Initialize default channels
export async function initializeChannels() {
  const channelsRef = collection(db, 'channels');
  const snapshot = await getDocs(channelsRef);

  if (snapshot.empty) {
    for (const channel of DEFAULT_CHANNELS) {
      await addDoc(channelsRef, {
        ...channel,
        memberCount: 0,
        createdAt: serverTimestamp(),
      });
    }
  }
}

// Get all channels
export async function getChannels(): Promise<Channel[]> {
  const channelsRef = collection(db, 'channels');
  const snapshot = await getDocs(channelsRef);

  const channels = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Channel[];

  // Sort by name on the client side
  return channels.sort((a, b) => a.name.localeCompare(b.name));
}

// Join channel
export async function joinChannel(channelId: string) {
  const channelRef = doc(db, 'channels', channelId);
  await updateDoc(channelRef, {
    memberCount: increment(1),
  });
}

// Leave channel
export async function leaveChannel(channelId: string) {
  const channelRef = doc(db, 'channels', channelId);
  await updateDoc(channelRef, {
    memberCount: increment(-1),
  });
}
