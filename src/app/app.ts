import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from './services/auth';
import { NotificationService } from './services/notification';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-faster');

  constructor(
    public authService: Auth,
    private router: Router,
    private notificationService: NotificationService
  ) {}

  // 🚪 MÉTODO DE LOGOUT COM NOTIFICAÇÃO
  logout(): void {
    console.log('🚪 Fazendo logout...');
    
    // 🔔 NOTIFICAÇÃO DE INFO
    this.notificationService.info('Fazendo logout...');
    
    this.authService.logout();
    this.router.navigate(['/login']);
    
    // 🔔 NOTIFICAÇÃO DE SUCESSO (após navegar)
    setTimeout(() => {
      this.notificationService.success('Logout realizado com sucesso!');
    }, 100);
    
    console.log('✅ Logout realizado - redirecionado para login');
  }
}
