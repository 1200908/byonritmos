import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './core/layout/footer';
import { Header } from './core/layout/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#conteudo">Saltar para o conteúdo</a>
    <app-header />
    <main id="conteudo"><router-outlet /></main>
    <app-footer />
  `,
  styles: `
    .skip {
      position: absolute;
      left: -999px;
      top: 0;
      background: var(--c-forest);
      color: #fff;
      padding: 0.5rem 1rem;
      z-index: 100;
    }
    .skip:focus {
      left: 0;
    }
  `,
})
export class App {}
