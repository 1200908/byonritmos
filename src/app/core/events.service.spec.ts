import { TestBed } from '@angular/core/testing';
import { EventsService } from './events.service';
import { AssociationEvent } from './models';

const event = (id: string, startDate: string, endDate?: string): AssociationEvent => ({
  id, title: id, startDate, endDate, place: 'Baião', category: 'acampamento', summary: 'Teste',
});

describe('EventsService', () => {
  let service: EventsService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventsService);
    service.today.set(new Date(2027, 5, 1));
  });

  it('mostra eventos futuros ou a decorrer, ordenados', () => {
    service.setEvents([
      event('futuro-2', '2027-08-06'),
      event('passado', '2027-01-10'),
      event('a-decorrer', '2027-05-30', '2027-06-02'),
      event('futuro-1', '2027-07-01'),
    ]);
    expect(service.upcoming().map((e) => e.id)).toEqual(['a-decorrer', 'futuro-1', 'futuro-2']);
  });

  it('calcula os dias até ao próximo evento', () => {
    service.setEvents([event('a', '2027-06-11')]);
    expect(service.daysToNext()).toBe(10);
  });

  it('devolve null quando não há eventos', () => {
    service.setEvents([]);
    expect(service.daysToNext()).toBeNull();
  });
});
