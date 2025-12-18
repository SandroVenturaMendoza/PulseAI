import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TechnologiesComponent } from '../../components/technologies-section/technologies-section.component';
import { TeamSectionComponent } from '../../components/team-section/team-section.component';
import { MainFeaturesSectionComponent } from '../../components/main-features-section/main-features-section.component';
import { StartSectionComponent } from '../../components/start-section/start-section.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'home',
  imports: [
    TechnologiesComponent,
    TeamSectionComponent,
    MainFeaturesSectionComponent,
    StartSectionComponent,
    RouterLink,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
