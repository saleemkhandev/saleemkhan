import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { BlogSeo } from '../../../core/seo/blog-seo';

@Component({
  selector: 'app-not-found-page',
  templateUrl: './not-found-page.html',
  styleUrl: './not-found-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage implements OnInit {
  private readonly seo = inject(BlogSeo);

  ngOnInit(): void {
    this.seo.applyNotFoundPage();
  }
}
