import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SponsorGroup } from '../../core/models';

/** Painel de organização, apoios e parceiros (estilo do rodapé do tunance). */
@Component({
  selector: 'app-sponsors',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel" [attr.aria-label]="heading()">
      @if (heading()) {
        <p class="heading">{{ heading() }}</p>
      }
      @for (group of groups(); track group.title) {
        <div class="group">
          <h3>{{ group.title }}</h3>
          <ul [class.single]="group.sponsors.length === 1">
            @for (s of group.sponsors; track s.name) {
              <li [title]="s.name">
                <img [src]="s.logo" [alt]="'Logótipo: ' + s.name" loading="lazy" />
              </li>
            }
          </ul>
        </div>
      }
    </section>
  `,
  styles: `
    .panel {
      background: #fff;
      color: var(--c-ink);
      border-radius: 2rem;
      padding: 1.75rem 1.5rem 0.75rem;
      text-align: center;
      box-shadow: 0 10px 30px rgb(0 0 0 / 0.18);
    }
    .heading {
      margin: 0 0 0.5rem;
      font-size: 0.8rem;
      color: var(--c-muted);
    }
    .group {
      margin-bottom: 1.5rem;
    }
    h3 {
      font-family: var(--font-body);
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #444;
      margin: 0 0 1rem;
    }
    h3::after {
      content: '';
      display: block;
      width: 60px;
      height: 2px;
      margin: 0.75rem auto 0;
      border-radius: 2px;
      background: linear-gradient(90deg, transparent, var(--c-olive), transparent);
    }
    ul {
      list-style: none;
      margin: 0 auto;
      padding: 0;
      max-width: 1000px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 1rem 1.25rem;
      align-items: center;
      justify-items: center;
    }
    ul.single {
      grid-template-columns: 1fr;
    }
    li {
      width: 130px;
      height: 100px;
      display: grid;
      place-items: center;
    }
    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.3s ease;
    }
    li:hover img {
      transform: scale(1.08);
    }
    @media (max-width: 560px) {
      .panel {
        border-radius: 1.5rem;
        padding: 1.25rem 0.75rem 0.25rem;
      }
      ul {
        grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
      }
      li {
        width: 96px;
        height: 76px;
      }
    }
    @media (hover: none) {
      li:hover img {
        transform: none;
      }
    }
  `,
})
export class Sponsors {
  readonly groups = input.required<SponsorGroup[]>();
  readonly heading = input('');
}
