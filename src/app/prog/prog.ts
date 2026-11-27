import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MovieData, MovieService } from '../service/movie';

@Component({
  selector: 'app-prog',
  imports: [FormsModule, RouterLink],
  templateUrl: './prog.html',
  styleUrl: './prog.scss',
})
export class Prog implements OnInit {
  films: MovieData[] = [];
  dateChoisie = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getFilms().subscribe((films) => (this.films = films));
  }

  get filmsDuJour(): MovieData[] {
    return this.films
      .filter((c) => c.date === this.dateChoisie)
      .sort((a, b) => (a.horaire ?? '').localeCompare(b.horaire ?? ''));
  }
}
