import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieData, MovieService } from '../../service/movie';

@Component({
  selector: 'app-carrousel',
  imports: [RouterLink],
  templateUrl: './carrousel.html',
  styleUrl: './carrousel.scss',
})
export class Carrousel implements OnInit {
  films: MovieData[] = [];
  start = 0;
  readonly perPage = 3;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getFilms().subscribe((films) => {
      // tri par date, puis un seul affichage par film (pas de doublons entre les séances)
      const tries = [...films].sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
      this.films = tries.filter((f, i) => tries.findIndex((x) => x.title === f.title) === i);
    });
  }

  get visibles(): MovieData[] {
    return this.films.slice(this.start, this.start + this.perPage);
  }

  precedent() {
    if (this.start > 0) this.start--;
  }

  suivant() {
    if (this.start + this.perPage < this.films.length) this.start++;
  }
}
