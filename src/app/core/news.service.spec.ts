import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { NewsService } from './news.service';

describe('NewsService', () => {
  let service: NewsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(NewsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('carrega, ordena e pagina notícias do JSON', async () => {
    const loading = service.load();
    const request = http.expectOne('data/news.json');
    request.flush([
      entry('old', '2024-02-10'),
      entry('new', '2026-05-27'),
      entry('middle', '2025-05-17'),
      entry('fourth', '2023-01-02'),
      entry('fifth', '2022-01-02'),
      entry('sixth', '2021-01-02'),
      entry('seventh', '2020-01-02'),
    ]);
    await loading;

    expect(service.total()).toBe(7);
    expect(service.latest().map((news) => news.id)).toEqual(['new', 'middle', 'old']);
    expect(service.visible().length).toBe(6);
    expect(service.hasMore()).toBe(true);

    service.showMore();
    expect(service.visible().length).toBe(7);
    expect(service.hasMore()).toBe(false);
  });
});

function entry(id: string, date: string) {
  return {
    id,
    date,
    title: id,
    summary: '',
    source: { name: 'Fonte', domain: 'fonte.pt' },
    url: 'https://fonte.pt/' + id,
    image: 'images/' + id + '.jpg',
    imageAlt: id,
  };
}
