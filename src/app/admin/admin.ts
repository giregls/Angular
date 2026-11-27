import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { MovieData, MovieService } from '../service/movie';
import { DEMO_FILMS } from '../service/movies.demo';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin implements OnInit {
  films: MovieData[] = [];
  film: Partial<MovieData> = { title: '' };
  isLoading = true;
  isEditing = false;
  editingFilmId: string | null = null;
  isFormVisible = false;
  errorMessage = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getFilms().subscribe({
      next: (films) => {
        this.films = films;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des films:', err);
        this.errorMessage = 'Impossible de charger les films.';
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    if (!this.film.title) return;

    const data: MovieData = {
      title: this.film.title,
      description: this.film.description ?? '',
      imageUrl: this.film.imageUrl ?? '',
      date: this.film.date ?? '',
      horaire: this.film.horaire ?? '',
    };

    if (this.isEditing && this.editingFilmId) {
      this.movieService
        .updateFilm(this.editingFilmId, data)
        .then(() => this.resetForm())
        .catch(() => (this.errorMessage = 'La mise à jour a échoué.'));
    } else {
      this.movieService.addFilm(data).subscribe({
        next: () => this.resetForm(),
        error: () => (this.errorMessage = "L'ajout a échoué."),
      });
    }
  }

  onEdit(film: MovieData): void {
    this.film = { ...film };
    this.editingFilmId = film.id!;
    this.isEditing = true;
    this.isFormVisible = true;
  }

  onDelete(film: MovieData): void {
    if (film.id && confirm(`Êtes-vous sûr de vouloir supprimer le film "${film.title}" ?`)) {
      this.movieService
        .deleteFilm(film.id)
        .catch(() => (this.errorMessage = 'La suppression a échoué.'));
    }
  }

  addDemoFilms(): void {
    DEMO_FILMS.forEach((c) => this.movieService.addFilm(c).subscribe());
  }

  resetForm(): void {
    this.film = { title: '' };
    this.isEditing = false;
    this.editingFilmId = null;
    this.errorMessage = '';
  }

  toggleForm() {
    this.isFormVisible = !this.isFormVisible;
  }
}
