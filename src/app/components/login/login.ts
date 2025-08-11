import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

    email =  '';
    password =  '';
    loading = false;
    error = '';

    constructor(
      private authService: Auth,
      private router: Router
    ) {}

    onSubmit(): void {
      this.loading = true;
      this.error = '';

      console.log('Tentando login...');

      this.authService.login(this.email, this.password).subscribe({
        next: (success) => {
          this.loading = false;
          if (success) {
            console.log('Login realizado com sucesso!');
            this.router.navigate(['/dashboard']);
          } else {
            console.log('Login falhou');
            this.error = 'Email ou senha incorretos';
          }
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Erro no sistema de login';
          console.error('Erro no login:', error);
        }
      });
    }

    fillTestData(type: 'admin' | 'user'): void {
      if (type === 'admin') {
        this.email = 'admin@test.com';
        this.password = '123456';
      } else {
        this.email = 'user@test.com';
        this.password = '123';
      }
    }
}
