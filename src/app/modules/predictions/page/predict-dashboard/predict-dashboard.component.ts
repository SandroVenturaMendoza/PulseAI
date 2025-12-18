import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-predict-dashboard',
  imports: [],
  templateUrl: './predict-dashboard.component.html',
  styleUrl: './predict-dashboard.component.css',
})
export class PredictDashboardComponent {
  private router = inject(Router);

  onSelectModule(module: 'ecg' | 'blood') {
    if (module === 'ecg') {
      this.router.navigate(['/predict/ecg']);
    } else if (module === 'blood') {
      this.router.navigate(['/predict/blood']);
    }
  }
}
