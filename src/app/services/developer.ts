import { Injectable } from '@angular/core';

export interface Developer {
  id: number;
  nome: string;
  email: string;
  idade: number;
  foto: string;
  online: boolean;
  cargo: string;
  skills: string[];
  experiencia: 'Junior' | 'Pleno' | 'Sênior';
  projetos: number;
  favorito: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DeveloperService {

  // Lista de desenvolvedores
  private developers: Developer[] = [
    {
      id: 1,
      nome: 'Fábio Crippa',
      email: 'crippa.fabiocrippa@gmail.com',
      idade: 43,
      foto: 'https://via.placeholder.com/150/4CAF50/FFFFFF?text=FC',
      online: true,
      cargo: 'Desenvolvedor Frontend Angular',
      skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
      experiencia: 'Pleno',
      projetos: 15,
      favorito: false
    },
    {
      id: 2,
      nome: 'Ana Silva',
      email: 'ana.silva@email.com',
      idade: 28,
      foto: 'https://via.placeholder.com/150/FF5722/FFFFFF?text=AS',
      online: false,
      cargo: 'Desenvolvedora Full Stack',
      skills: ['React', 'Node.js', 'MongoDB', 'Python'],
      experiencia: 'Sênior',
      projetos: 32,
      favorito: true
    },
    {
      id: 3,
      nome: 'Carlos Santos',
      email: 'carlos.santos@email.com',
      idade: 35,
      foto: 'https://via.placeholder.com/150/9C27B0/FFFFFF?text=CS',
      online: true,
      cargo: 'DevOps Engineer',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
      experiencia: 'Sênior',
      projetos: 28,
      favorito: false
    }
  ];

  // Método para obter todos os desenvolvedores
  getAllDevelopers(): Developer[] {
    return [...this.developers];
  }

  // Método para obter um desenvolvedor por ID
  getDeveloperById(id: number): Developer | undefined {
    return this.developers.find(dev => dev.id === id);
  }

  //CRUD Operations
  // Método para adicionar um novo desenvolvedor
  
  //1- Omit<Developer, 'id'> = TypeScript Utility Type que significa:
  // "pega a interface Developer mas REMOVE o campo 'id'"
  
  //2 - Por que Omit? Porque quando criamos um novo desenvolvedor, 
  // não queremos que o usuário forneça o ID - o sistema gera automaticamente!
  addDeveloper(developer: Omit<Developer, 'id'>): void {
    const newId = Math.max(...this.developers.map(d => d.id)) + 1;
    this.developers.push({ ...developer, id: newId });
  }

  // Método para atualizar um desenvolvedor
  updateDeveloper(id: number, updates: Partial<Developer>): boolean {
    const index = this.developers.findIndex( d => d.id === id);
    if (index !== -1) {
      this.developers[index] = { ...this.developers[index], ...updates };
      return true;
    }
    return false;
  }

  // Método para remover um desenvolvedor
  deleteDeveloper(id: number): boolean {
    const index = this.developers.findIndex(dev => dev.id === id);
    if (index !== -1) {
      this.developers.splice(index, 1);
      return true;
    }
    return false;
  }

  // Método para alternar o status online/offline
  toggleOnlineStatus(id: number): void {
    const developer = this.getDeveloperById(id);
    if (developer) {
      developer.online = !developer.online;
    }
  }

  toggleFavorito(id: number): void {
    const developer = this.getDeveloperById(id);
    if (developer) {
      developer.favorito = !developer.favorito;
    }
  }

  addSkill(id: number, skill: string): boolean {
    const developer = this.getDeveloperById(id);
    if (developer && !developer.skills.includes(skill)) {
      developer.skills.push(skill);
      return true;
    }
    return false;
  }

  removeSkill(id: number, skill: string): boolean {
    const developer = this.getDeveloperById(id);
    if (developer) {
      const index = developer.skills.indexOf(skill);
      if (index !== -1) {
        developer.skills.splice(index,1);
        return true;
      }
    }
    return false;
  }
}

