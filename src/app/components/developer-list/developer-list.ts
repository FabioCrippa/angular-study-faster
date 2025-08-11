import { Component, OnInit } from '@angular/core';
import { DeveloperService, Developer } from '../../services/developer';

@Component({
  selector: 'app-developer-list',
  standalone: false,
  templateUrl: './developer-list.html',
  styleUrl: './developer-list.css'
})
export class DeveloperList implements OnInit {

    developers: Developer[] = [];
    
    constructor(private developerService: DeveloperService) {}

    ngOnInit(): void {
      this.loadDevelopers();
    }

    loadDevelopers(): void {
      this.developers = this.developerService.getAllDevelopers();
      console.log('🚀 Lista de desenvolvedores carregada:', this.developers);
    }

    toggleOnLine(id: number): void {
      this.developerService.toggleOnlineStatus(id);
    }

    toggleFavorito(id: number): void {
      this.developerService.toggleFavorito(id);
    }

    deleteDeveloper(id: number): void {
      if (confirm('Tem certeza que deseja remover este desenvolvedor:')) {
        this.developerService.deleteDeveloper(id);
        this.loadDevelopers();
      }
    }

    getOnlineCount(): number {
      return this.developers.filter(dev => dev.online).length;
    }

    getFavoritesCount(): number {
      return this.developers.filter(dev => dev.favorito).length;
    }
}
