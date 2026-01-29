import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth';
import { AuthStore } from '../../../stores/auth.store';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {

  currentUser;
  isLoggedIn;

  constructor(
    private authService: AuthService,
    private authStore: AuthStore,
    private router: Router
  ) {

    this.currentUser = this.authStore.currentUser;
    this.isLoggedIn = this.authStore.isLoggedIn;
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}