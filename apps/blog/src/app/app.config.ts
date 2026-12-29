import { LocationStrategy } from '@angular/common';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { ArticleRepository } from './core/content/article-repository';
import { GeneratedArticleRepository } from './core/content/generated-article-repository';
import { MountPathLocationStrategy } from './core/routing/mount-path-location-strategy';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(withEventReplay()),
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes, withComponentInputBinding()),
    { provide: LocationStrategy, useClass: MountPathLocationStrategy },
    {
      provide: ArticleRepository,
      useClass: GeneratedArticleRepository,
    },
  ],
};
