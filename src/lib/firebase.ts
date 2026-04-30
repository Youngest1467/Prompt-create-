import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, query, where, orderBy, limit, onSnapshot, serverTimestamp } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Create/Update user doc
    const userRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        isPremium: false,
        createdAt: serverTimestamp()
      });
    }
    
    return user;
  } catch (error) {
    console.error("Error signing in:", error);
    throw error;
  }
}

export async function upgradeToPremium(userId: string) {
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, { isPremium: true }, { merge: true });
  } catch (error) {
    console.error("Error upgrading user:", error);
    throw error;
  }
}

export async function savePromptToHistory(userId: string, original: string, polished: string, templateId?: string) {
  try {
    await addDoc(collection(db, 'history'), {
      userId,
      original,
      polished,
      templateId: templateId || 'custom',
      timestamp: Date.now()
    });
  } catch (error) {
    console.error("Error saving prompt:", error);
  }
}

export function getUserHistory(userId: string, callback: (history: any[]) => void) {
  const q = query(
    collection(db, 'history'),
    where('userId', '==', userId),
    orderBy('timestamp', 'desc'),
    limit(20)
  );

  return onSnapshot(q, (snapshot) => {
    const history = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(history);
  });
}
