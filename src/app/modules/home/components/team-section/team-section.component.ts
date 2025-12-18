import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TeamCardComponent } from '../team-card/team-card.component';
import { Member } from '../../interfaces/member.interface';

@Component({
  selector: 'team-section',
  imports: [TeamCardComponent],
  templateUrl: './team-section.component.html',
  styleUrl: './team-section.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamSectionComponent {
  teamMembers = signal<Member[]>([
    { name: 'Paolo', surname: 'Siancas', role: 'Full Stack Developer' },
    { name: 'Daniel', surname: 'Diaz', role: 'Backend Developer' },
    { name: 'Sandro', surname: 'Ventura', role: 'Backend Developer' },
    { name: 'Gustavo', surname: 'Contreras', role: 'Backend Designer' },
    { name: 'Carol', surname: 'Arteaga', role: 'Backend Designer' },
    { name: 'Juan', surname: 'Sessarego', role: 'Backend Designer' },
  ]);
}
