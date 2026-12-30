import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARCHIVE, GALLERY, SPONSOR_GROUPS } from '../../core/site-data';
import { PageHeader } from '../../shared/page-header/page-header';
import { Sponsors } from '../../shared/sponsors/sponsors';

@Component({
  selector: 'app-edition',
  imports: [PageHeader, Sponsors, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (edition(); as e) {
      <app-page-header [eyebrow]="'Arquivo · ' + e.year" [title]="e.label" [lead]="e.place" />

      <section class="container block">
        <p class="note">
          Registo histórico de uma edição do festival Byonritmos.
          @if (e.note) {
            {{ e.note }}
          }
        </p>

        <h2>Destaques</h2>
        <ul class="tags">
          @for (h of e.highlights; track h) {
            <li>{{ h }}</li>
          }
        </ul>
      </section>

      @if (images().length) {
        <section class="container block">
          <h2>Imagens</h2>
          <div class="gallery">
            @for (g of images(); track g.src) {
              <figure [class.poster]="g.kind === 'cartaz'">
                <img [src]="g.src" [alt]="g.alt" loading="lazy" />
                <figcaption>
                  {{ g.caption }} <small>{{ g.credit }}</small>
                </figcaption>
              </figure>
            }
          </div>
        </section>
      }

      <section class="container block">
        <h2>Parceiros da edição</h2>
        @if (!e.sponsors) {
          <p class="muted">Lista de parceiros a confirmar para esta edição.</p>
        }
        <app-sponsors [groups]="sponsors()" />
      </section>

      <section class="container block">
        <a routerLink="/arquivo" class="arrow-link back"><span class="arrow" aria-hidden="true">+</span> Voltar ao arquivo</a>
      </section>
    } @else {
      <app-page-header title="Edição não encontrada" />
      <section class="container block">
        <a routerLink="/arquivo" class="arrow-link back"><span class="arrow" aria-hidden="true">+</span> Voltar ao arquivo</a>
      </section>
    }
  `,
  styles: `
    .block {
      margin-top: 2.5rem;
    }
    .note {
      background: var(--c-cream-2);
      border-left: 4px solid var(--c-olive);
      padding: 0.9rem 1.2rem;
      border-radius: 8px;
    }
    .tags {
      list-style: none;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .tags li {
      background: var(--c-paper);
      border: 1px solid var(--c-line);
      border-radius: 999px;
      padding: 0.35rem 0.9rem;
      font-weight: 600;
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
    figure img {
      width: 100%;
      height: 240px;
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
    small,
    .muted {
      color: var(--c-muted);
    }
  `,
})
export class Edition {
  /** Parâmetro de rota :year (via withComponentInputBinding). */
  readonly year = input<string>();

  protected readonly edition = computed(() =>
    ARCHIVE.find((e) => String(e.year) === this.year()),
  );

  protected readonly images = computed(() => {
    const srcs = this.edition()?.images ?? [];
    return GALLERY.filter((g) => srcs.includes(g.src));
  });

  /** Parceiros da edição; enquanto não houver lista própria, usa a lista base a confirmar. */
  protected readonly sponsors = computed(() => this.edition()?.sponsors ?? SPONSOR_GROUPS);
}
