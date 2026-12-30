import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BYONRITMOS_LOGO_URL } from '../../core/site-data';

/** Logótipo oficial Byonritmos (círculo verde-oliva com penas). */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img
    [src]="logoUrl"
    alt="Byonritmos"
    [width]="size()"
    [height]="size()"
  />`,
  styles: `
    :host {
      display: inline-flex;
    }
    img {
      display: block;
      height: auto;
    }
  `,
})
export class Logo {
  /** Tamanho em px da imagem quadrada do logótipo oficial. */
  readonly size = input(48);
  protected readonly logoUrl = BYONRITMOS_LOGO_URL;
}
