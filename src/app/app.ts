import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header-section/header-section.component';
import { FooterSectionComponent } from './shared/footer-section/footer-section.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterSectionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('PulseAI');
}
