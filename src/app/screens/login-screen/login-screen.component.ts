import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-screen',
  templateUrl: './login-screen.component.html',
  styleUrls: ['./login-screen.component.scss']
})
export class LoginScreenComponent {
  passwordVisible = false;

  constructor(private router: Router) {}

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  handleLogin(event: Event) {
    event.preventDefault();
    console.log('Formulario de login enviado');
    // Aquí iría la lógica de login
  }

  goToRegister() {
    this.router.navigate(['/registro']);
  }
}

