import { TestBed } from '@angular/core/testing';
import { EventsService } from './events.service';
import { AssociationEvent } from './models';

const ev = (id: string, startDate: string, endDate?: string): AssociationEvent => ({
  id,
  title: id,
  startDate,
  endDate,
  place: 'Baião',
  category: 'acampamento',
  summary: '',
});

describe('EventsService', () => {
  let service: EventsService;

  beforeEach(() => {
    service = TestBed.inject(EventsService);
    service.today.set(new Date(2027, 5, 1)); // 1 jun 2027
  });

  it('mostra só eventos futuros ou a decorrer, ordenados', () => {
    service.setEvents([
      ev('futuro-2', '2027-08-06'),
      ev('passado', '2027-01-10'),
      ev('a-decorrer', '2027-05-30', '2027-06-02'),
      ev('futuro-1', '2027-07-01'),
    ]);
    expect(service.upcoming().map((e) => e.id)).toEqual(['a-decorrer', 'futuro-1', 'futuro-2']);
  });

  it('calcula os dias até ao próximo evento', () => {
    service.setEvents([ev('a', '2027-06-11')]);
    expect(service.daysToNext()).toBe(10);
  });

  it('sem eventos, não há próximo', () => {
    service.setEvents([]);
    expect(service.next()).toBeUndefined();
    expect(service.daysToNext()).toBeNull();
  });
});
