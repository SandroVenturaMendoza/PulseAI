import { Component, input } from '@angular/core';

@Component({
  selector: 'app-prediction-result',
  standalone: true,
  imports: [],
  templateUrl: './prediction-result.component.html',
  styleUrl: './prediction-result.component.css',
})
export class PredictionResultComponent {
  isPredicted = input.required<boolean>();
  isCorrect = input<boolean>(false);
}
