import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACTS, PENDING_CONFIRMATION } from '../../core/site-data';
import { PageHeader } from '../../shared/page-header/page-header';
import { NotifyForm } from '../../shared/notify-form/notify-form';

@Component({
  selector: 'app-contact',
  imports: [PageHeader, NotifyForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header
      eyebrow="Contactos"
      title="Fala connosco"
      lead="Dúvidas, inscrições, parcerias ou imprensa: contacta a Associação Byonritmos."
    />

    <section class="container block">
      <div class="grid">
        <article class="card">
          <h3>Email</h3>
          @if (c.email) {
            <a [href]="'mailto:' + c.email">{{ c.email }}</a>
          } @else {
            <p class="muted">A publicar após confirmação.</p>
          }
        </article>
        <article class="card">
          <h3>Telefone</h3>
          @if (c.phone) {
            <a [href]="'tel:' + c.phone">{{ c.phone }}</a>
          } @else {
            <p class="muted">A publicar após confirmação.</p>
          }
        </article>
        <article class="card">
          <h3>Redes sociais</h3>
          @if (c.instagram || c.facebook) {
            <div class="social">
              @if (c.instagram) {
                <a [href]="c.instagram" target="_blank" rel="noopener">Instagram</a>
              }
              @if (c.facebook) {
                <a [href]="c.facebook" target="_blank" rel="noopener">Facebook</a>
              }
            </div>
          } @else {
            <p class="muted">Ligações oficiais a publicar após confirmação.</p>
          }
        </article>
        <article class="card">
          <h3>Parcerias</h3>
          <p>Queres apoiar um evento da associação? Fala connosco por email.</p>
        </article>
      </div>
    </section>

    <section class="container block">
      <app-notify-form />
    </section>

    <section class="container block">
      <details>
        <summary>Informação em validação com a associação</summary>
        <ul class="checklist">
          @for (p of pending; track p.title) {
            <li>
              <strong>{{ p.title }}</strong> <span>{{ p.description }}</span>
            </li>
          }
        </ul>
      </details>
    </section>
  `,
  styles: `
    .block {
      margin-top: 2.5rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
    }
    .card {
      background: var(--c-paper);
      border: 1px solid var(--c-line);
      border-radius: var(--radius);
      padding: 1.25rem 1.5rem;
    }
    .card h3 {
      margin-top: 0;
      color: var(--c-olive);
    }
    .card a {
      font-weight: 700;
    }
    .social {
      display: flex;
      gap: 1rem;
    }
    .muted {
      color: var(--c-muted);
      margin: 0;
    }
    details {
      background: var(--c-paper);
      border: 1px solid var(--c-line);
      border-radius: var(--radius);
      padding: 1rem 1.25rem;
    }
    summary {
      cursor: pointer;
      font-weight: 700;
      color: var(--c-olive);
    }
    .checklist {
      list-style: none;
      padding: 0;
      display: grid;
      gap: 0.4rem;
      margin-top: 1rem;
    }
    .checklist li {
      border-left: 3px solid var(--c-olive);
      padding-left: 0.75rem;
    }
    .checklist span {
      color: var(--c-muted);
    }
  `,
})
export class Contact {
  protected readonly c = CONTACTS;
  protected readonly pending = PENDING_CONFIRMATION;
}
