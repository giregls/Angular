import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';

  constructor(private router: Router, private authService: AuthService) {}

  register() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }
    if (this.password.length < 6) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas.';
      return;
    }
    this.authService
      .signUp(this.email, this.password)
      .then(() => this.router.navigate(['/']))
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          this.errorMessage = 'Cet email est déjà utilisé.';
        } else if (error.code === 'auth/invalid-email') {
          this.errorMessage = 'Email invalide.';
        } else {
          this.errorMessage = "Erreur lors de l'inscription.";
        }
      });
  }
}
