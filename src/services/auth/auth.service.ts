import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import type { User } from '../../types';

// Interface segregation: narrow, focused contract
export interface IAuthService {
  signIn(email: string, password: string): Promise<User>;
  signUp(email: string, password: string, displayName: string): Promise<User>;
  signInWithGoogle(): Promise<User>;
  signOut(): Promise<void>;
  onAuthStateChange(callback: (user: User | null) => void): () => void;
}

const mapFirebaseUser = (user: FirebaseUser): User => ({
  id: user.uid,
  email: user.email!,
  displayName: user.displayName,
  photoURL: user.photoURL,
});

// Factory function (Dependency Inversion: depends on firebase/auth abstraction)
export const createAuthService = (): IAuthService => ({
  async signIn(email, password) {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return mapFirebaseUser(user);
  },

  async signUp(email, password, displayName) {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    await updateProfile(user, { displayName });
    return mapFirebaseUser({ ...user, displayName });
  },

  async signInWithGoogle() {
    const provider = new GoogleAuthProvider();
    const { user } = await signInWithPopup(auth, provider);
    return mapFirebaseUser(user);
  },

  async signOut() {
    await fbSignOut(auth);
  },

  onAuthStateChange(callback) {
    return onAuthStateChanged(auth, (user) => {
      callback(user ? mapFirebaseUser(user) : null);
    });
  },
});

export const authService = createAuthService();
