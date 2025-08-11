import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

@Injectable({
  providedIn: 'root'
})
export class Auth {
  
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor() {
    this.checkStoredAuth();
  }

  login(email: string, password: string): Observable<boolean> {
    return new Observable(observer => {

      setTimeout(() => {
        if (email === 'admin@test.com' && password === '123456') {
          const user: AuthUser = {
            id: 1,
            name: 'Fábio Crippa',
            email: 'admin@test.com',
            role: 'admin'
          };
          this.setCurrentUser(user);
          observer.next(true);
        } else if (email === 'user@test.com' && password === '123') {
          const user: AuthUser = {
            id: 2,
            name: 'Usuário Teste',
            email: 'user@test.com',
            role: 'user'
          };
          this.setCurrentUser(user);
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      }, 1000);
    });
  }

  // 🚪 LOGOUT (com proteção SSR)
  logout(): void {
    // Só limpar localStorage se estiver no browser
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    console.log('👋 Usuário deslogado');
  }

  // 👤 DEFINIR USUÁRIO ATUAL (com proteção SSR)
  private setCurrentUser(user: AuthUser): void {
    // Só salvar no localStorage se estiver no browser
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
    console.log('✅ Usuário logado:', user);
  }

  // 🔍 VERIFICAR AUTENTICAÇÃO ARMAZENADA (com proteção SSR)
  private checkStoredAuth(): void {
    // Verificar se está no browser (não no servidor)
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        try {
          const user: AuthUser = JSON.parse(storedUser);
          this.currentUserSubject.next(user);
          this.isAuthenticatedSubject.next(true);
          console.log('✅ Usuário restaurado do localStorage:', user);
        } catch (error) {
          console.error('❌ Erro ao parsear usuário do localStorage:', error);
          localStorage.removeItem('currentUser');
        }
      }
    } else {
      console.log('🔧 localStorage não disponível (SSR ou servidor)');
    }
  }

  get currentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  hasRole(role: string): boolean {
    return this.currentUser?.role === role;
  }

  isAdmin(): boolean {
    return this.hasRole('admin');
  }
}
