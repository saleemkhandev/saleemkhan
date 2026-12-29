import { PathLocationStrategy } from '@angular/common';
import { Injectable } from '@angular/core';

/**
 * Renders the Blog root as `/blog` instead of `/blog/`.
 *
 * The production `baseHref` must keep its trailing slash for relative assets,
 * but the public URL without it is canonical and `/blog/` redirects. Angular's
 * `NoTrailingSlashPathLocationStrategy` does not cover the root route.
 */
@Injectable()
export class MountPathLocationStrategy extends PathLocationStrategy {
  override prepareExternalUrl(internal: string): string {
    return super.prepareExternalUrl(internal).replace(/(.)\/(?=$|[?#])/, '$1');
  }
}
