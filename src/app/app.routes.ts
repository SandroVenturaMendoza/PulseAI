import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/home/pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'predict',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./modules/predictions/page/predict-dashboard/predict-dashboard.component').then(
            (m) => m.PredictDashboardComponent
          ),
      },
      {
        path: 'ecg',
        loadComponent: () =>
          import('./modules/predictions/components/heartBeat-predict/heartBeat.component').then(
            (m) => m.HeartBeatComponent
          ),
      },
      {
        path: 'blood',
        loadComponent: () =>
          import('./modules/predictions/components/blood-predict/blood-predict.component').then(
            (m) => m.BloodPredictComponent
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/notFound-page/notFound-page.component').then((m) => m.NotFoundPageComponent),
    data: { type: '404' },
  },
];
