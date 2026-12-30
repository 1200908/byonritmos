import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { EventsService } from '../../core/events.service';
import { AssociationEvent } from '../../core/models';
import { EventCard } from '../../shared/event-card/event-card';
import { PageHeader } from '../../shared/page-header/page-header';
import { NotifyForm } from '../../shared/notify-form/notify-form';

type Filter = 'todos' | AssociationEvent['category'];

@Component({
  selector: 'app-agenda',
  imports: [PageHeader, EventCard, NotifyForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header
      eyebrow="Agenda"
      title="Próximos eventos"
      lead="Todos os eventos promovidos pela Associação Byonritmos: festival, acampamentos, oficinas e atividades na comunidade."
    />
    <section class="container block">
      @if (events.upcoming().length) {
        <div class="filters" role="tablist" aria-label="Filtrar por tipo">
          @for (f of filters(); track f) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="filter() === f"
              [class.active]="filter() === f"
              (click)="filter.set(f)"
            >
              {{ f }}
            </button>
          }
        </div>
        <div class="grid">
          @for (e of visible(); track e.id) {
            <app-event-card [event]="e" />
          }
        </div>
      } @else {
        <div class="empty">
          <h2>Ainda não há eventos anunciados</h2>
          <p>Assim que a associação anunciar um novo evento, ele aparece aqui primeiro.</p>
        </div>
      }
    </section>
    <section class="container block">
      <app-notify-form />
    </section>
  `,
  styles: `
    .block {
      margin-top: 2.5rem;
    }
    .filters {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 1.5rem;
    }
    .filters button {
      border: 2px solid var(--c-olive);
      background: transparent;
      color: var(--c-olive);
      border-radius: 999px;
      padding: 0.4rem 1rem;
      font-weight: 700;
      text-transform: capitalize;
      cursor: pointer;
    }
    .filters button.active {
      background: var(--c-olive);
      color: var(--c-cream);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.25rem;
    }
    .empty {
      text-align: center;
      padding: 3rem 1.5rem;
      border: 2px dashed var(--c-line);
      border-radius: var(--radius);
      background: var(--c-cream-2);
    }
  `,
})
export class Agenda {
  protected readonly events = inject(EventsService);
  protected readonly filter = signal<Filter>('todos');

  protected readonly filters = computed<Filter[]>(() => [
    'todos',
    ...new Set(this.events.upcoming().map((e) => e.category)),
  ]);

  protected readonly visible = computed(() => {
    const f = this.filter();
    const list = this.events.upcoming();
    return f === 'todos' ? list : list.filter((e) => e.category === f);
  });
}
