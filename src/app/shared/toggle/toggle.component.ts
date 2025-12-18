import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-toggle',
  imports: [],
  templateUrl: './toggle.component.html',
  styleUrl: './toggle.component.css',
})
export class ToggleComponent {
  // Signal que mantiene el tema actual
  theme = signal<'light' | 'dark'>('light');

  constructor() {
    // Efecto: sincroniza class en el <html> y localStorage cuando cambie la señal
    effect(() => {
      const t = this.theme();
      if (typeof document === 'undefined') return;
      document.documentElement.classList.toggle('dark', t === 'dark');
      localStorage.setItem('theme', t);
    });
  }

  ngOnInit(): void {
    // Inicializar tema (guardado o preferencia del sistema)
    if (typeof window === 'undefined') return;

    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initial = saved || system;

    this.theme.set(initial);
  }

  // Método para alternar el tema
  toggle(): void {
    this.theme.update((cur) => (cur === 'light' ? 'dark' : 'light'));
  }
}
