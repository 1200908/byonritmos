import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACTS } from '../../core/site-data';

/** Ícones de Instagram e Facebook. Só mostra as redes preenchidas em CONTACTS. */
@Component({
  selector: 'app-social-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (c.instagram) {
      <a [href]="c.instagram" target="_blank" rel="noopener" aria-label="Instagram da Byonritmos">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
        </svg>
      </a>
    }
    @if (c.facebook) {
      <a [href]="c.facebook" target="_blank" rel="noopener" aria-label="Facebook da Byonritmos">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9z"
          />
        </svg>
      </a>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      gap: 0.4rem;
      align-items: center;
    }
    a {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      color: inherit;
      transition:
        background 0.2s ease,
        transform 0.2s ease;
    }
    a:hover {
      background: rgb(127 127 127 / 0.15);
      transform: translateY(-1px);
    }
    svg {
      width: 20px;
      height: 20px;
    }
    :host(.lg) a {
      width: 42px;
      height: 42px;
      border: 1px solid currentColor;
    }
  `,
})
export class SocialLinks {
  protected readonly c = CONTACTS;
}
