import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

type Role = 'admin' | 'empleado';

type Mode =
  | 'login'
  | 'register'
  | 'recovery';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})

export class Login {

  mode: Mode = 'login';

  selectedRole: Role | null = null;

  errorMessage = '';

  successMessage = '';

  loginData = {
    username: '',
    password: ''
  };

  recoveryValue = '';

  constructor(private router: Router) {}

  get canLogin(): boolean {

    return !!(
      this.loginData.username.trim() &&
      this.loginData.password.trim() &&
      this.selectedRole
    );

  }

  changeMode(mode: Mode): void {

    this.mode = mode;
    this.clearMessages();

  }

  selectRole(role: Role): void {

    this.selectedRole = role;
    this.clearMessages();

  }

  clearMessages(): void {

    this.errorMessage = '';
    this.successMessage = '';

  }


  login(): void {

    const fakeUsers = {
      admin: {
        username: 'admin',
        password: '1234',
        route: '/admin/dashboard'
      },

      empleado: {
        username: 'empleado',
        password: '1234',
        route: '/empleado/pedidos'
      }
    };

    const currentUser =
      this.selectedRole
        ? fakeUsers[this.selectedRole]
        : null;

    const validUser =
      currentUser &&
      this.loginData.username === currentUser.username &&
      this.loginData.password === currentUser.password;

    if (!validUser) {

      this.errorMessage =
        'Usuario o contraseña incorrectos';

      return;

    }

    localStorage.setItem(
      'isLogged',
      'true'
    );

    localStorage.setItem(
      'role',
      this.selectedRole!
    );

    this.router.navigate([
      currentUser.route
    ]);

  }

  recoverPassword(): void {

    this.clearMessages();

    this.successMessage =
      'Se envió una recuperación simulada';

  }

}