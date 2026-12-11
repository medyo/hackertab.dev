import { initializeApp } from 'firebase/app'
import type { Auth, User } from 'firebase/auth'
import { getAuth } from 'firebase/auth/web-extension'
import { FIREBASE_API_KEY } from 'src/config'

const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
}

let firebaseAuth: Auth

if (!FIREBASE_API_KEY) {
  console.warn('Missing Firebase api Key, Auth features will not work')
  firebaseAuth = {
    currentUser: null,
    authStateReady: () => Promise.resolve(),
    onAuthStateChanged: (callback: (user: User | null) => void) => {
      callback(null)
      return () => undefined
    },
    signOut: () => Promise.resolve(),
  } as Auth
} else {
  // Initialize Firebase
  const app = initializeApp(firebaseConfig)
  firebaseAuth = getAuth(app)
}

export { firebaseAuth }
