
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { LoginComponent } from './components/login/login.component';
import { PlantDashboardComponent } from './components/plant-dashboard/plant-dashboard.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LoginComponent, PlantDashboardComponent]
})
export class AppComponent {
  isLoggedIn = signal(false);

  handleLoginSuccess(): void {
    this.isLoggedIn.set(true);
  }

  handleLogout(): void {
    this.isLoggedIn.set(false);
  }
}