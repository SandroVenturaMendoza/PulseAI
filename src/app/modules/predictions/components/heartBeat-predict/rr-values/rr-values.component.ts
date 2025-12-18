import { Component, input } from '@angular/core';

@Component({
  selector: 'app-rr-values',
  standalone: true,
  imports: [],
  templateUrl: './rr-values.component.html',
  styleUrl: './rr-values.component.css',
})
export class RrValuesComponent {
  rrPrev = input.required<string>();
  rrNext = input.required<string>();
  rrRatio = input.required<string>();
}
