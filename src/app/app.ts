import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './app.html'
})
export class App {
  private auth = inject(AuthService);

  logout() {
    this.auth.logout();
    location.href = '/gallery';
  }
}
