import { Component, OnInit } from '@angular/core';
import { DeveloperService, Developer } from '../../services/developer';

@Component({
  selector: 'app-user-profile',
  standalone: false,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {

  // Agora usa o tipo Developer do service
  usuario: Developer | undefined;

  // 🔥 DEPENDENCY INJECTION - Injetar o service
  constructor(private developerService: DeveloperService) {}

  // Lifecycle hook - carregar dados do service
  ngOnInit(): void {
    this.usuario = this.developerService.getDeveloperById(1);
    console.log('🚀 Component conectado ao service!');
    console.log('Dados carregados:', this.usuario);
  }

  // 🔥 MÉTODOS AGORA DELEGAM PARA O SERVICE
  toggleStatus(): void {
    if (this.usuario) {
      this.developerService.toggleOnlineStatus(this.usuario.id);
    }
  }

  cumprimentar(): void {
    if (this.usuario) {
      const saudacao = this.usuario.online ?
        `Olá! ${this.usuario.nome} está disponível para conversar!` :
        `${this.usuario.nome} está offline no momento.`;
      alert(saudacao);
    }
  }

  adicionarSkill(): void {
    const novaSkill = prompt('Digite uma nova habilidade:');
    if (this.usuario && novaSkill) {
      this.developerService.addSkill(this.usuario.id, novaSkill);
    }
  }

  removerSkill(skill: string): void {
    if (this.usuario) {
      this.developerService.removeSkill(this.usuario.id, skill);
    }
  }

  // 🔥 GETTERS COM OPTIONAL CHAINING
  get statusTexto(): string {
    return this.usuario?.online ? 'Disponível' : 'Ausente';
  }

  get corStatus(): string {
    return this.usuario?.online ? '#4CAF50' : '#f44336';
  }

  get totalSkills(): number {
    return this.usuario?.skills.length || 0;
  }

  get experienciaIcon(): string {
    if (this.totalSkills >= 5) return '🚀';
    if (this.totalSkills >= 3) return '⭐';
    return '🌱';
  }

  get nivelExperiencia(): string {
    if (this.totalSkills >= 5) return 'Expert';
    if (this.totalSkills >= 3) return 'Intermediário';
    return 'Iniciante';
  }
}
