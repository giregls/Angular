import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

export interface ReservationData {
  userId: string;
  userEmail: string;
  filmId: string;
  filmTitle: string;
  createdAt: number;
}

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  constructor(private firestore: Firestore) {}

  addReservation(reservation: ReservationData) {
    return addDoc(collection(this.firestore, 'reservations'), reservation);
  }
}
