import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToggleComponent } from '../toggle/toggle.component';

@Component({
  selector: 'header-section',
  imports: [RouterLink, ToggleComponent],
  templateUrl: './header-section.component.html',
  styleUrl: './header-section.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {}
