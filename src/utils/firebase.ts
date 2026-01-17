import { FirebaseApp, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.UMI_APP_FIREBASE_API_KEY,
  authDomain: process.env.UMI_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.UMI_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.UMI_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.UMI_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.UMI_APP_FIREBASE_APP_ID,
};

let app: FirebaseApp;
let db: Firestore;
let auth: Auth;

const configureFirebase = () => {
  if (!app) {
    app = initializeApp(firebaseConfig);
    db = initializeFirestore(app, {
      ignoreUndefinedProperties: true,
    });
    auth = getAuth(app);
  }
  return { app, auth, db };
};

// Initialize Firebase by default
const {
  app: defaultApp,
  auth: defaultAuth,
  db: defaultDb,
} = configureFirebase();

export {
  defaultApp as app,
  defaultAuth as auth,
  configureFirebase,
  defaultDb as db,
};
