import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="ph wave-bottom">
      <div class="container inner">
        @if (eyebrow()) {
          <p class="eyebrow">{{ eyebrow() }}</p>
        }
        <h1>{{ title() }}</h1>
        @if (lead()) {
          <p class="lead">{{ lead() }}</p>
        }
      </div>
    </header>
  `,
  styles: `
    .ph {
      position: relative;
      overflow: hidden;
      background: var(--grad-brand);
      color: var(--c-cream);
      padding-top: 3.5rem;
      text-align: center;
      margin-bottom: 0.5rem;
    }
    .inner {
      position: relative;
      z-index: 1;
      padding-bottom: 1.5rem;
    }
    .eyebrow {
      margin: 0;
      font-weight: 800;
      font-size: 0.8rem;
      letter-spacing: 0.25em;
      text-transform: uppercase;
      opacity: 0.85;
    }
    h1 {
      color: inherit;
      margin: 0.1rem 0 0.5rem;
      font-size: clamp(3.2rem, 8vw, 5rem);
    }
    .lead {
      max-width: 60ch;
      margin: 0 auto;
      font-size: 1.15rem;
      opacity: 0.92;
    }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>('');
  readonly lead = input<string>('');
}
