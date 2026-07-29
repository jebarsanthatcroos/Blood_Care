

import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import axios from 'axios';

const firebaseConfig = {
  apiKey: Process.env.REACT_APP_FIREBASE_API_KEY ,
  authDomain: Process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: Process.env.REACT_APP_FIREBASE_PROJECT_ID ,
  storageBucket: Process.env.REACT_APP_FIREBASE_STORAGE_BUCKET ,
  messagingSenderId: Process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID ,
  appId: Process.env.REACT_APP_FIREBASE_APP_ID ,
};

const VAPID_KEY = Process.env.REACT_APP_FIREBASE_VAPID_KEY ,


const API_BASE = process.env.REACT_APP_API_URL;

const firebaseApp = initializeApp(firebaseConfig);

/**
 * Requests browser notification permission, gets an FCM token, and registers
 * it with the backend so admin broadcasts can reach this device.
 * @param {string} portal - 'donor' | 'hospital' | 'bloodbank'
 * @param {string} ownerEmail - the logged-in user's email
 * @param {string} ownerName
 * @param {string} [bloodGroup] - only for donor portal
 */
export async function requestPushPermission(portal, ownerEmail, ownerName, bloodGroup) {
  try {
    if (!('serviceWorker' in navigator) || !('Notification' in window)) {
      console.warn('Push notifications are not supported in this browser.');
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.log('Push permission not granted.');
      return null;
    }

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
    const messaging = getMessaging(firebaseApp);
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration });

    if (!token) {
      console.warn('Could not get push token.');
      return null;
    }

    await axios.post(`${API_BASE}/push/register-token`, {
      token, portal, ownerEmail, ownerName, bloodGroup,
    });

    onMessage(messaging, (payload) => {
      const { title, body } = payload.notification || {};
      if (title) {
        new Notification(title, { body });
      }
    });

    console.log('✅ Push notifications enabled.');
    return token;
  } catch (err) {
    console.error('Push permission setup failed:', err);
    return null;
  }
}