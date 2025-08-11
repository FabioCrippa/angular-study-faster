import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';

// Importar components
import { UserProfile } from './components/user-profile/user-profile';
import { DeveloperList } from './components/developer-list/developer-list';
import { ApiTest } from './components/api-test/api-test';
import { Login } from './components/login/login';

const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/dashboard', 
    pathMatch: 'full' 
  },
  { 
    path: 'login', 
    component: Login,
    data: { title: 'Login - Sistema' }
  },
  { 
    path: 'dashboard', 
    component: UserProfile,
    canActivate: [AuthGuard],
    data: { title: 'Dashboard - Meu Perfil' }
  },
  { 
    path: 'team', 
    component: DeveloperList,
    canActivate: [AuthGuard],
    data: { title: 'Equipe - Desenvolvedores' }
  },
  { 
    path: 'api-test', 
    component: ApiTest,
    canActivate: [AuthGuard],
    data: { title: 'API Test - HTTP Client' }
  },
  { 
    path: '**', 
    redirectTo: '/dashboard' 
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
