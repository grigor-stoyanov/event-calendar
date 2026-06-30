import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  auth = inject(AuthService);
  router = inject(Router);
  onLogout(){
    this.auth.logout();
    this.router.navigate(['/auth/login'])
  }
}
