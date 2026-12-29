import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_LINKS } from '../site-data';
import { Logo } from '../../shared/logo/logo';
import { SocialLinks } from '../../shared/social-links/social-links';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Logo, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="site-header" [class.scrolled]="scrolled()">
      <div class="container bar">
        <a routerLink="/" class="brand" aria-label="Byonritmos, página inicial" (click)="close()">
          <app-logo [size]="52" />
        </a>

        <nav id="main-nav" [class.open]="open()" aria-label="Principal">
          @for (link of links; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: link.path === '/' }"
              (click)="close()"
              >{{ link.label }}</a
            >
          }
        </nav>

        <app-social-links class="social" />

        <button
          type="button"
          class="burger"
          [class.x]="open()"
          [attr.aria-expanded]="open()"
          aria-controls="main-nav"
          [attr.aria-label]="open() ? 'Fechar menu' : 'Abrir menu'"
          (click)="toggle()"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `,
  styleUrl: './header.css',
})
export class Header {
  protected readonly links = NAV_LINKS;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 10);
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }
}
