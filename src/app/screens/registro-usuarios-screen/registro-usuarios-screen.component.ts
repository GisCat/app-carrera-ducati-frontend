import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-usuarios-screen',
  templateUrl: './registro-usuarios-screen.component.html',
  styleUrls: ['./registro-usuarios-screen.component.scss']
})
export class RegistroUsuariosScreenComponent {
  passwordVisible: boolean = false;

  // Inyecta el Router en el constructor
  constructor(private router: Router) { }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  handleRegister(event: Event): void {
    event.preventDefault(); // Evita que el formulario recargue la página
    console.log("Formulario de registro enviado");
    // Aquí iría la lógica para registrar al usuario
  }

  // Función para navegar de vuelta al login
  goToLogin(): void {
    this.router.navigate(['/']); // Navega a la ruta raíz (login)
  }
}
