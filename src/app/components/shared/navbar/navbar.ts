import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../../services/user';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  isOpen = false;
  user: any = {};

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {

    // 👇 أول تحميل
    this.user = this.userService.getUser();

    // 👇 أي تغيير حي يوصلك فورًا
    this.userService.user$.subscribe(user => {
      this.user = user;
    });
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  goToProfile() {
    this.router.navigate(['/profile']);
    this.isOpen = false;
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}