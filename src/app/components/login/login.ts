import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    // Simulation de connexion - à remplacer par votre vraie logique
    if (this.credentials.email && this.credentials.password) {
      this.authService.login(this.credentials.email, this.credentials.password);
      this.router.navigate(['/dashboard']);
    }
  }
}