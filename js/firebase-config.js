// Reuses the same Firebase project as the calendar app, so the same
// email/password logs into both, and each app writes to its own
// document under users/{uid}/... in the same Firestore database.
export const firebaseConfig = {
  apiKey: "AIzaSyBzfXTH15RO-AwCAyVsYL-nXWQGDHS6CBs",
  authDomain: "zero-calendar-cf506.firebaseapp.com",
  projectId: "zero-calendar-cf506",
  storageBucket: "zero-calendar-cf506.firebasestorage.app",
  messagingSenderId: "777159762490",
  appId: "1:777159762490:web:f5acb8862017ca09030b03",
};
