import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// Interface da notificação
export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  
  // Estado das notificações
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  constructor() {}

  // 🔔 MOSTRAR NOTIFICAÇÃO
  show(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info', duration: number = 4000): void {
    const notification: Notification = {
      id: this.generateId(),
      message,
      type,
      duration
    };

    // Adicionar à lista
    const currentNotifications = this.notificationsSubject.value;
    this.notificationsSubject.next([...currentNotifications, notification]);

    // Auto-remover após o tempo especificado
    setTimeout(() => {
      this.remove(notification.id);
    }, duration);

    console.log(`🔔 Notificação ${type}:`, message);
  }

  // ✅ MÉTODOS DE CONVENIÊNCIA
  success(message: string, duration?: number): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration?: number): void {
    this.show(message, 'error', duration);
  }

  warning(message: string, duration?: number): void {
    this.show(message, 'warning', duration);
  }

  info(message: string, duration?: number): void {
    this.show(message, 'info', duration);
  }

  // 🗑️ REMOVER NOTIFICAÇÃO
  remove(id: string): void {
    const currentNotifications = this.notificationsSubject.value;
    const filteredNotifications = currentNotifications.filter(n => n.id !== id);
    this.notificationsSubject.next(filteredNotifications);
  }

  // 🧹 LIMPAR TODAS
  clear(): void {
    this.notificationsSubject.next([]);
  }

  // 🔧 GERAR ID ÚNICO
  private generateId(): string {
    return 'notification_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
