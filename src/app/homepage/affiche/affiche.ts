import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieData, MovieService } from '../../service/movie';
import { AuthService } from '../../service/auth';
import { ReservationService } from '../../service/reservation';

@Component({
  selector: 'app-affiche',
  imports: [],
  templateUrl: './affiche.html',
  styleUrl: './affiche.scss',
})
export class Affiche implements OnInit {
  film?: MovieData;
  user: any = null;
  reserve = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private authService: AuthService,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.movieService.getFilm(id).subscribe((film) => (this.film = film));
    }
    this.authService.getUser().subscribe((user) => (this.user = user));
  }

  reserver() {
    if (!this.user) {
      this.router.navigate(['/login']);
      return;
    }
    if (!this.film?.id) return;

    this.reservationService
      .addReservation({
        userId: this.user.uid,
        userEmail: this.user.email,
        filmId: this.film.id,
        filmTitle: this.film.title,
        createdAt: Date.now(),
      })
      .then(() => (this.reserve = true))
      .catch(() => (this.errorMessage = "La réservation a échoué, réessayez plus tard."));
  }
}
