import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ARCHIVE, GALLERY } from '../../core/site-data';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-archive',
  imports: [PageHeader, NgOptimizedImage, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header
      eyebrow="Galeria e arquivo"
      title="Arquivo"
      lead="Edições passadas do festival Byonritmos e outros momentos da associação: fotografias, cartazes e destaques."
    />
    <section class="container block">
      <h2>Edições do festival</h2>
      <div class="editions">
        @for (e of editions; track e.year) {
          <article class="card">
            <span class="year">{{ e.year }}</span>
            <h3>{{ e.label }}</h3>
            <p class="place">{{ e.place }}</p>
            <ul>
              @for (h of e.highlights; track h) {
                <li>{{ h }}</li>
              }
            </ul>
            @if (e.note) {
              <p class="note">{{ e.note }}</p>
            }
            <a class="more arrow-link" [routerLink]="['/arquivo', e.year]">Ver página da edição <span class="arrow" aria-hidden="true">→</span></a>
          </article>
        }
      </div>

      <h2>Galeria</h2>
      <div class="gallery">
        @for (g of gallery; track g.src) {
          <figure [class.poster]="g.kind === 'cartaz'">
            <img
              [ngSrc]="g.src"
              [width]="g.width"
              [height]="g.height"
              [alt]="g.alt"
              loading="lazy"
            />
            <figcaption>
              {{ g.caption }}
              <small>{{ g.credit }}</small>
            </figcaption>
          </figure>
        }
      </div>
    </section>
  `,
  styles: `
    .block {
      margin-top: 3rem;
    }
    .editions {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1rem;
      margin-bottom: 3rem;
    }
    .card {
      background: var(--c-paper);
      border: 1px solid var(--c-line);
      border-radius: var(--radius);
      padding: 1.25rem 1.5rem;
    }
    .year {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 2rem;
      color: var(--c-terra);
    }
    h3 {
      margin: 0;
      color: var(--c-forest);
    }
    .place {
      color: var(--c-muted);
      font-weight: 600;
    }
    ul {
      padding-left: 1.1rem;
    }
    .note {
      font-size: 0.9rem;
      background: var(--c-cream-2);
      padding: 0.6rem 0.9rem;
      border-radius: 8px;
    }
    .more {
      color: var(--c-teal);
    }
    .gallery {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1rem;
    }
    figure {
      margin: 0;
      background: var(--c-paper);
      border: 1px solid var(--c-line);
      border-radius: var(--radius);
      overflow: hidden;
    }
    img {
      width: 100%;
      height: 220px;
      object-fit: cover;
      display: block;
    }
    .poster img {
      object-fit: contain;
      background: var(--c-cream-2);
    }
    figcaption {
      padding: 0.75rem 1rem;
      font-size: 0.9rem;
      display: grid;
    }
  `,
})
export class Archive {
  protected readonly editions = ARCHIVE;
  protected readonly gallery = GALLERY;
}
