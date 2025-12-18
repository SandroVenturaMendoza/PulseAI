import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'start-section',
  imports: [RouterLink],
  templateUrl: './start-section.component.html',
  styleUrl: './start-section.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StartSectionComponent {}
