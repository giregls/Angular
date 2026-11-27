import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  user: any;
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getUser().subscribe((user) => (this.user = user));
  }

  login() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez entrer votre email et votre mot de passe.';
      return;
    }
    this.authService
      .signIn(this.email, this.password)
      .then(() => this.router.navigate(['/admin']))
      .catch(() => (this.errorMessage = 'Email ou mot de passe incorrect.'));
  }

  logout() {
    this.authService
      .signOut()
      .then(() => {
        this.user = null;
        this.successMessage = 'Déconnexion réussie';
      })
      .catch((error) => console.error('Erreur lors de la déconnexion', error));
  }
}
