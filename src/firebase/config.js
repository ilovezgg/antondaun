import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
	 apiKey: "AIzaSyCZqwG4I8WQBq0wDoAeR3V2tQu_wNGP7H8",
  authDomain: "antonsosal.firebaseapp.com",
  projectId: "antonsosal",
  storageBucket: "antonsosal.firebasestorage.app",
  messagingSenderId: "89239068687",
  appId: "1:89239068687:web:92e62af0d74b5e1fa4837a"
}

const app = initializeApp(firebaseConfig)

const auth = getAuth(app)
const db = getFirestore(app)

export { auth, db }
