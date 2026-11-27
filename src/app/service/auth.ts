import { Injectable, NgZone } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  setPersistence,
  browserLocalPersistence,
  authState
} from '@angular/fire/auth';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private afAuth: Auth, private ngZone: NgZone) {}

  // Sign Up
  async signUp(email: string, password: string) {
    try {
      return await this.ngZone.run(() => {
        return createUserWithEmailAndPassword(this.afAuth, email, password);
      });
    } catch (error) {
      console.error('Error during sign-up', error);
      throw error;
    }
  }

  // Sign In
  async signIn(email: string, password: string) {
    try {
      await this.ngZone.run(() => setPersistence(this.afAuth, browserLocalPersistence));
      return await this.ngZone.run(() => {
        return signInWithEmailAndPassword(this.afAuth, email, password);
      });
    } catch (error) {
      console.error('Error during sign-in', error);
      throw error;
    }
  }

  // Sign Out
  async signOut(): Promise<void> {
    try {
      await this.ngZone.run(() => signOut(this.afAuth));
    } catch (error) {
      console.error('Error during sign-out', error);
      throw error;
    }
  }

  // Get the currently authenticated user
  getUser() {
    return authState(this.afAuth);
  }

}
