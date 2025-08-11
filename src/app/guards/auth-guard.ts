import { CanActivate, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Auth } from '../services/auth';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})


export class AuthGuard implements CanActivate{
  
  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  canActivate(): Observable<boolean> {
    return this.authService.isAuthenticated$.pipe(
      map(isAuthenticated => {
        if (isAuthenticated) {
          console.log('Acesso autorizado');
          return true;
        } else {
          console.log('Acesso negado - redirecionamento para login');
          this.router.navigate(['/login']);
          return false;
        }
      })
    );
  }
}
