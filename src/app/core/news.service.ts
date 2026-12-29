import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { NewsItem } from './models';

/**
 * Carrega o arquivo de notícias de `public/data/news.json`.
 *
 * Para acrescentar notícias não é preciso alterar componentes Angular:
 * basta adicionar um objeto ao JSON e colocar a capa em `public/images/noticias/`.
 */
@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly http = inject(HttpClient);
  private readonly all = signal<NewsItem[]>([]);

  readonly loading = signal(false);
  readonly error = signal(false);
  readonly page = signal(1);
  readonly pageSize = 6;

  readonly visible = computed(() => this.all().slice(0, this.page() * this.pageSize));
  /** Destaques para a página inicial, sempre por ordem de data. */
  readonly latest = computed(() => this.all().slice(0, 3));
  readonly hasMore = computed(() => this.visible().length < this.all().length);
  readonly total = computed(() => this.all().length);

  async load(): Promise<void> {
    if (this.loading() || this.all().length) return;

    this.loading.set(true);
    this.error.set(false);
    try {
      const entries = await firstValueFrom(this.http.get<NewsItem[]>('data/news.json'));
      this.all.set(
        entries
          .filter((entry) => entry.title && entry.url && entry.image)
          .sort((a, b) => b.date.localeCompare(a.date)),
      );
    } catch {
      this.error.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  showMore(): void {
    this.page.update((page) => page + 1);
  }
}
