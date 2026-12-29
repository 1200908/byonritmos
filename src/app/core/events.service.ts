import { Injectable, computed, signal } from '@angular/core';
import { AssociationEvent } from './models';
import { EVENTS } from './site-data';

const DAY = 24 * 60 * 60 * 1000;

@Injectable({ providedIn: 'root' })
export class EventsService {
  /** Data de referência (permite testes). */
  readonly today = signal(startOfDay(new Date()));

  private readonly all = signal<AssociationEvent[]>(EVENTS);

  /** Eventos ainda por acontecer ou a decorrer, ordenados por data. */
  readonly upcoming = computed(() =>
    this.all()
      .filter((e) => toDate(e.endDate ?? e.startDate).getTime() >= this.today().getTime())
      .sort((a, b) => a.startDate.localeCompare(b.startDate)),
  );

  readonly next = computed<AssociationEvent | undefined>(() => this.upcoming()[0]);

  /** Dias até ao próximo evento (0 = hoje / a decorrer). */
  readonly daysToNext = computed(() => {
    const n = this.next();
    if (!n) return null;
    const diff = toDate(n.startDate).getTime() - this.today().getTime();
    return Math.max(0, Math.ceil(diff / DAY));
  });

  setEvents(events: AssociationEvent[]): void {
    this.all.set(events);
  }

  /** Gera um ficheiro .ics para adicionar ao calendário. */
  icsHref(e: AssociationEvent): string {
    const d = (s: string) => s.replaceAll('-', '');
    const end = new Date(toDate(e.endDate ?? e.startDate).getTime() + DAY)
      .toISOString()
      .slice(0, 10);
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Byonritmos//PT',
      'BEGIN:VEVENT',
      `UID:${e.id}@byonritmos`,
      `DTSTART;VALUE=DATE:${d(e.startDate)}`,
      `DTEND;VALUE=DATE:${d(end)}`,
      `SUMMARY:${e.title}`,
      `LOCATION:${e.place}`,
      `DESCRIPTION:${e.summary}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ];
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
  }
}

function toDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
