import { initializeApp, FirebaseApp } from 'firebase/app';
import { environment } from '../../../environments/environment';

export const firebaseConfig = environment.firebase;
export const firebaseApp: FirebaseApp = initializeApp(firebaseConfig);
