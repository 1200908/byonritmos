import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Logótipo oficial Byonritmos (círculo verde-oliva com penas). */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img
    src="images/logo-byonritmos.png"
    alt="Byonritmos"
    [width]="width()"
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
  /** Altura em px; o ficheiro tem proporção 310×232. */
  readonly size = input(48);
  protected readonly width = computed(() => Math.round((this.size() * 310) / 232));
}
