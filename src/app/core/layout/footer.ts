import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_LINKS } from '../site-data';
import { Logo } from '../../shared/logo/logo';
import { SocialLinks } from '../../shared/social-links/social-links';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Logo, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer wave-top">
      <div class="container grid">
        <div>
          <h2>Organização</h2>
          <app-logo [size]="90" />
          <p>
            Associação cultural de Baião. Promove eventos de música, dança, criação artística e
            participação comunitária, incluindo o festival Byonritmos.
          </p>
          <app-social-links class="lg" />
        </div>
        <nav aria-label="Rodapé">
          <h2>Navegação</h2>
          @for (link of links; track link.path) {
            <a [routerLink]="link.path">{{ link.label }}</a>
          }
        </nav>
        <div>
          <h2>Apoio</h2>
          <div class="org-logos">
            <span class="org-logo">
              <img src="images/logos/baiao1.png" alt="Município de Baião" loading="lazy" />
            </span>
          </div>
          <p class="muted"><a routerLink="/contactos" class="arrow-link">Contactar a associação <span class="arrow" aria-hidden="true">→</span></a></p>
        </div>
      </div>
      <div class="container legal">
        <p>© {{ year }} Byonritmos</p>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      background: var(--grad-brand);
      color: var(--c-cream);
      margin-top: 4rem;
      padding-bottom: 1.5rem;
    }
    .footer > .grid {
      padding-top: 2rem;
    }
    .grid {
      display: grid;
      gap: 2rem;
      grid-template-columns: 1.4fr 1fr 1.4fr;
    }
    h2 {
      font-size: 2rem;
      color: var(--c-sun);
      margin-bottom: 0.5rem;
    }
    h2::after {
      display: none;
    }
    nav {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    nav a {
      position: relative;
      align-self: flex-start;
      color: var(--c-cream);
      text-decoration: none;
      opacity: 0.9;
      padding: 0.1rem 0;
    }
    /* mesmo traço de pincel da navbar, em creme */
    nav a::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 7px;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 8' preserveAspectRatio='none'%3E%3Cpath d='M2 5 C 12 1, 22 7, 32 4 S 50 2, 58 5' fill='none' stroke='%23f4efe1' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E")
        no-repeat center / 100% 100%;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.25s ease;
    }
    nav a:hover {
      opacity: 1;
    }
    nav a:hover::after,
    nav a:focus-visible::after {
      transform: scaleX(1);
    }
    .org-logos {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .org-logo {
      display: inline-flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.4rem;
    }
    .org-logo img {
      height: 40px;
      width: auto;
      filter: brightness(0) invert(1);
    }
    .arrow-link {
      color: var(--c-cream);
    }
    .muted {
      opacity: 0.9;
      font-size: 0.9rem;
    }
    .legal {
      margin-top: 2rem;
      padding-top: 1rem;
      border-top: 1px solid rgb(255 255 255 / 0.25);
      font-size: 0.85rem;
      opacity: 0.85;
      text-align: center;
    }
    .legal p {
      margin: 0;
    }
    @media (max-width: 800px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly year = Math.max(2027, new Date().getFullYear());
}
