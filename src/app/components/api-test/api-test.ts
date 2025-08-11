import { Component, OnInit } from '@angular/core';
import { ApiService, ApiUser } from '../../services/api';

@Component({
  selector: 'app-api-test',
  standalone: false,
  templateUrl: './api-test.html',
  styleUrl: './api-test.css'
})
export class ApiTest implements OnInit {

  users: ApiUser[] = [];
  loading = false;
  error: string | null = null;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;
    
    console.log('🚀 Iniciando requisição (timeout: 5s, retry: 2x)...');
    
    const startTime = Date.now();
    
    this.apiService.getUsers().subscribe({
      next: (users) => {
        const loadTime = Date.now() - startTime;
        console.log(`✅ Dados carregados em ${loadTime}ms:`, users);
        this.users = users;
        this.loading = false;
      },
      error: (error) => {
        const loadTime = Date.now() - startTime;
        console.error(`❌ Falhou após ${loadTime}ms:`, error);
        this.error = 'API demorou muito. Usando dados de exemplo.';
        this.loading = false;
      }
    });
  }

  reloadData(): void {
    console.log('🎯 Requisição HTTP finalizada!');
    this.loadUsers();
  }

  testSpecificUser(id: number): void {
    console.log('🔍 Testando busca de usuário específico...');
    this.apiService.getUserById(id).subscribe({
      next: (user) => {
        console.log('👤 Usuário encontrado:', user);
        alert(`Usuário encontrado: ${user.name} - ${user.email}`);
      },
      error: (error) => {
        console.error('❌ Erro ao buscar usuário:', error);
      }
    })
  }
}
