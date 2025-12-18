import { Component, computed, input, signal } from '@angular/core';
import { Member } from '../../interfaces/member.interface';

@Component({
  selector: 'team-card',
  imports: [],
  templateUrl: './team-card.component.html',
  styleUrl: './team-card.component.css',
})
export class TeamCardComponent {
  members = input.required<Member[]>();
  // nameSignal = signal('Paolo');
  // surnameSignal = signal('Siancas');
  // roleSignal = signal('Full Stack Developer');

  //cuando se usa computed no puede recibir argumentos por eso es mejor usar una función normal
  getInitials(name: string, surname: string): string {
    const letters = name?.charAt(0) ?? '';
    const surnameLetters = surname?.charAt(0) ?? '';
    return letters + surnameLetters;
  }

  // Alternativa usando computed, pero no es la mejor opción puede recibir argumentos pero no es reactivo
  // getInitialsSignal = (name: string, surname: string) =>
  //   computed(() => {
  //     const first = name?.trim().charAt(0) ?? '';
  //     const last = surname?.trim().charAt(0) ?? '';
  //     return first + last;
  //   });
}
