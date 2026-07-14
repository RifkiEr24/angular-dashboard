import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '@api/auth/auth.service';
import { UserProfile, UserService } from '@api/user.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly userService = inject(UserService);

  readonly userName = signal('');

  ngOnInit() {
    this.loadUser();
  }

  private async loadUser() {
    try {
      const res = await this.userService.get_user();
      const user: UserProfile = res?.data ?? {};
      this.userName.set(user.peopleName ?? user.name ?? user.username ?? '');
    } catch {
      this.userName.set('');
    }
  }

  logout() {
    this.auth.logout();
  }
}
