import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../service/auth';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  user$;

  constructor(private authService: AuthService, private router: Router) {
    this.user$ = this.authService.getUser();
  }

  logout() {
    this.authService.signOut().then(() => this.router.navigate(['/']));
  }
}
