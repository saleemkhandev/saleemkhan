import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-page/home-page').then((m) => m.HomePage),
    title: 'Saleem Khan | Senior Software Engineer | Bengaluru',
  },
  {
    path: '404',
    loadComponent: () =>
      import('./features/not-found/not-found-page/not-found-page').then(
        (m) => m.NotFoundPage,
      ),
    title: 'Page not found | Saleem Khan',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found-page/not-found-page').then(
        (m) => m.NotFoundPage,
      ),
    title: 'Page not found | Saleem Khan',
  },
];
