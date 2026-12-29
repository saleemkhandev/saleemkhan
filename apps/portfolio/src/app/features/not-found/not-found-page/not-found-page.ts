import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  OnInit,
  inject,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SITE } from '../../../core/constants/site';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  templateUrl: './not-found-page.html',
  styleUrl: './not-found-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  protected readonly site = SITE;

  ngOnInit(): void {
    this.title.setTitle(`Page not found | ${SITE.name}`);
    this.meta.updateTag({
      name: 'description',
      content: 'The requested page could not be found on saleemkhan.dev.',
    });
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    this.document.querySelector('link[rel="canonical"]')?.remove();
    this.meta.removeTag("property='og:type'");
    this.meta.removeTag("property='og:title'");
    this.meta.removeTag("property='og:description'");
    this.meta.removeTag("property='og:url'");
    this.meta.removeTag("name='twitter:title'");
    this.meta.removeTag("name='twitter:description'");
    this.document.getElementById('site-json-ld')?.remove();
  }
}
