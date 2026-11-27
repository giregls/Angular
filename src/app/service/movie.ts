import { Injectable } from '@angular/core';
import {
  Firestore, collection, addDoc, doc, deleteDoc, updateDoc, collectionData, docData,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface MovieData {
  id?: string; // Identifiant du film (généré par Firestore)
  title: string; // Titre du film
  description?: string;
  imageUrl?: string;
  date?: string; // format YYYY-MM-DD
  horaire?: string; // format HH:mm
}

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private collectionPath = 'concerts';

  constructor(private firestore: Firestore) {}

  addFilm(film: MovieData): Observable<void> {
    const filmCollection = collection(this.firestore, this.collectionPath);
    return new Observable((observer) => {
      addDoc(filmCollection, film)
        .then(() => {
          observer.next();
          observer.complete();
        })
        .catch((err) => {
          console.error("Erreur lors de l'ajout du film :", err);
          observer.error(err);
        });
    });
  }

  getFilms(): Observable<MovieData[]> {
    const filmCollection = collection(this.firestore, this.collectionPath);
    return collectionData(filmCollection, { idField: 'id' }) as Observable<MovieData[]>;
  }

  getFilm(id: string): Observable<MovieData | undefined> {
    const filmDoc = doc(this.firestore, `${this.collectionPath}/${id}`);
    return docData(filmDoc, { idField: 'id' }) as Observable<MovieData | undefined>;
  }

  deleteFilm(id: string): Promise<void> {
    const filmDoc = doc(this.firestore, `${this.collectionPath}/${id}`);
    return deleteDoc(filmDoc).catch((err) => {
      console.error('Erreur lors de la suppression du film :', err);
      throw err;
    });
  }

  updateFilm(id: string, film: Partial<MovieData>): Promise<void> {
    const filmDoc = doc(this.firestore, `${this.collectionPath}/${id}`);
    return updateDoc(filmDoc, film).catch((err) => {
      console.error('Erreur lors de la mise à jour du film :', err);
      throw err;
    });
  }
}
