import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  usuario = '';
  password = '';

  constructor(private router: Router){}

  iniciarSesion() {

    if(this.usuario === 'admin' && this.password === '1234'){
      alert('Inicio de sesión correcto');
      this.router.navigate(['/formulario']);
    } else {
      alert('Usuario o contraseña incorrectos');
    }

  }

}