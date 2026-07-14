// src/lib/firebase.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
  setPersistence,
  type Auth,
} from "firebase/auth";
import { getDatabase } from "firebase/database";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyCBe1zGbd5CsBF2bshV1wztX8JQScpK5JI",
  authDomain: "mhrm-72fbe.firebaseapp.com",
  projectId: "mhrm-72fbe",
  storageBucket: "mhrm-72fbe.firebasestorage.app",
  messagingSenderId: "569430719003",
  appId: "1:569430719003:web:76f7d9e881aa5fcd1216be",
  measurementId: "G-0LNRWDPKY7",
  // ✅ required for Realtime Database
  databaseURL: "https://mhrm-72fbe-default-rtdb.firebaseio.com",
};

// Singleton app
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth singleton with proper persistence per platform
let _auth: Auth;

if (Platform.OS === "web") {
  _auth = getAuth(app);
  // make web persist across refresh
  setPersistence(_auth, browserLocalPersistence).catch(() => {});
} else {
  // native / Expo Go
  _auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

export const auth = _auth;

// Realtime Database singleton
export const db = getDatabase(app);
