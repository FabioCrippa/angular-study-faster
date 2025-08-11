import { Component } from '@angular/core';
import { NotificationService, Notification } from '../../services/notification';

@Component({
  selector: 'app-notifications',
  standalone: false,
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications {

  constructor(public notificationService: NotificationService) {}  // ← DEVE SER PUBLIC

  // 🗑️ REMOVER NOTIFICAÇÃO MANUALMENTE
  removeNotification(id: string): void {
    this.notificationService.remove(id);
  }

  // 🎨 OBTER ÍCONE POR TIPO
  getIcon(type: string): string {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return 'ℹ️';
    }
  }
}
