import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError, timeout, retry } from 'rxjs/operators'; // ← NOVOS OPERATORS

export interface ApiUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  private readonly API_URL = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  // Busca TODOS os usuários
  getUsers(): Observable<ApiUser[]> {
    console.log('📡 Buscando usuários da API...');
    return this.http.get<ApiUser[]>(`${this.API_URL}/users`)
      .pipe(
        timeout(5000), // ← 5 segundos de timeout
        retry(2),      // ← Tenta 2 vezes se falhar
        map(users => {
          console.log('✅ Usuários recebidos:', users.length);
          return users;
        }),
        catchError(error => {
          console.error('❌ Erro ao buscar usuários:', error);
          // Retorna dados mock em caso de erro
          return of(this.getMockUsers());
        })
      );
  }

  // Busca UM usuário pelo ID
  getUserById(id: number): Observable<ApiUser> {
    return this.http.get<ApiUser>(`${this.API_URL}/users/${id}`);
  }

  // Cria novo usuário
  createUser(user: Partial<ApiUser>): Observable<ApiUser> {
    return this.http.post<ApiUser>(`${this.API_URL}/users`, user);
  }

  // Atualiza usuário existente
  updateUser(id: number, user: Partial<ApiUser>): Observable<ApiUser> {
    return this.http.put<ApiUser>(`${this.API_URL}/users/${id}`, user);
  }

  // Remove usuário
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/users/${id}`);
  }

  // Dados mock para fallback
  private getMockUsers(): ApiUser[] {
    return [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'leanne@example.com',
        phone: '1-770-736-8031',
        website: 'hildegard.org'
      },
      {
        id: 2,
        name: 'Ervin Howell',
        email: 'ervin@example.com',
        phone: '010-692-6593',
        website: 'anastasia.net'
      },
      {
        id: 3,
        name: 'Clementine Bauch',
        email: 'clementine@example.com',
        phone: '1-463-123-4447',
        website: 'ramiro.info'
      }
    ];
  }
}
