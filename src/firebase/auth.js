import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from './config';

export const loginEmailPassword = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const registerEmailPassword = (email, password, displayName) => {
  return createUserWithEmailAndPassword(auth, email, password).then(cred => {
    return updateProfile(cred.user, { displayName }).then(() => cred);
  });
};

export const loginWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

export const resetPassword = (email) => {
  return sendPasswordResetEmail(auth, email);
};

export const logoutUser = () => {
  return signOut(auth);
};

export const getCurrentUser = () => auth.currentUser;