import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AssociationEvent } from '../../core/models';
import { EventsService } from '../../core/events.service';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let e = event();
    <article class="card ev" [class.featured]="featured()">
      @if (e.image) {
        <img [src]="e.image" [alt]="e.title" loading="lazy" />
      }
      <div class="body">
        <div class="date">
          <span class="day">{{ e.startDate | date: 'dd' }}</span>
          <span class="month">{{ e.startDate | date: 'MMM' }}</span>
        </div>
        <div>
          <span class="cat">{{ e.category }}</span>
          @if (e.registrationOpen) {
            <span class="open">Inscrições abertas</span>
          }
          @if (e.free) {
            <span class="free">Entrada livre</span>
          }
          <h3>{{ e.title }}</h3>
          <p class="meta">
            {{ e.startDate | date: 'dd/MM/yyyy' }}
            @if (e.endDate) {
              a {{ e.endDate | date: 'dd/MM/yyyy' }}
            }
            @if (e.time) {
              · {{ e.time }}
            }
            · {{ e.place }}
          </p>
          <p>{{ e.summary }}</p>
          <div class="actions">
            @if (e.registrationUrl) {
              <a class="btn-sm primary" [href]="e.registrationUrl" target="_blank" rel="noopener"
                >Inscrever-me</a
              >
            }
            <a class="btn-sm" [href]="events.icsHref(e)" [download]="e.id + '.ics'"
              >Adicionar ao calendário</a
            >
          </div>
        </div>
      </div>
    </article>
  `,
  styles: `
    .ev {
      overflow: hidden;
      height: 100%;
    }
    img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      display: block;
    }
    .featured img {
      height: 260px;
    }
    .body {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 1rem;
      padding: 1.25rem;
    }
    .date {
      background: var(--grad-brand);
      color: var(--c-cream);
      border-radius: var(--blob);
      width: 68px;
      padding: 0.5rem 0;
      text-align: center;
      display: grid;
      align-self: start;
    }
    .day {
      font-family: var(--font-display);
      font-size: 2.2rem;
      line-height: 1;
    }
    .month {
      text-transform: uppercase;
      font-size: 0.75rem;
      letter-spacing: 0.1em;
    }
    .cat,
    .open,
    .free {
      display: inline-block;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 0.15rem 0.6rem;
      border-radius: 999px;
      margin-right: 0.3rem;
      background: var(--c-cream-2);
      color: var(--c-olive);
    }
    .open {
      background: var(--c-olive);
      color: var(--c-cream);
    }
    .free {
      background: var(--c-teal);
      color: var(--c-cream);
    }
    h3 {
      margin: 0.5rem 0 0.25rem;
      color: var(--c-olive);
      font-size: 2rem;
    }
    .meta {
      color: var(--c-muted);
      font-size: 0.9rem;
      margin: 0 0 0.5rem;
    }
    .actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-top: 0.75rem;
    }
    .btn-sm {
      padding: 0.4rem 0.9rem;
      border-radius: 22px 16px 20px 14px / 16px 22px 14px 20px;
      border: 2px solid var(--c-olive);
      color: var(--c-olive);
      font-weight: 700;
      font-size: 0.85rem;
      text-decoration: none;
    }
    .btn-sm.primary {
      background: var(--c-olive);
      color: var(--c-cream);
    }
  `,
})
export class EventCard {
  readonly event = input.required<AssociationEvent>();
  readonly featured = input(false);
  protected readonly events = inject(EventsService);
}
