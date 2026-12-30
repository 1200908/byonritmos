import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { EVENTS, NAV_LINKS } from './core/site-data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('deve criar a aplicação', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve mostrar a navegação principal', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('app-header nav a').length).toBe(NAV_LINKS.length);
    expect(el.querySelectorAll('app-header app-social-links a').length).toBe(2);
  });
});

describe('Dados do site', () => {
  it('não deve apresentar eventos antigos como atuais', () => {
    expect(EVENTS.length).toBe(0);
  });

  it('todas as rotas da navegação existem', () => {
    const paths = routes.map((r) => '/' + r.path);
    for (const link of NAV_LINKS) {
      expect(paths).toContain(link.path === '/' ? '/' : link.path);
    }
  });
});
