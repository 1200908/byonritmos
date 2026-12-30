import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { DatePipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventsService } from '../../core/events.service';
import { NewsService } from '../../core/news.service';
import { Pillar } from '../../core/models';
import { BYONRITMOS_LOGO_URL, PILLARS } from '../../core/site-data';
import { EventCard } from '../../shared/event-card/event-card';
import { NotifyForm } from '../../shared/notify-form/notify-form';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgOptimizedImage, EventCard, NotifyForm, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  protected readonly events = inject(EventsService);
  protected readonly news = inject(NewsService);
  protected readonly logoUrl = BYONRITMOS_LOGO_URL;
  protected readonly pillars = PILLARS;
  protected readonly moreEvents = computed(() => this.events.upcoming().slice(1, 4));

  protected readonly icons: Record<Pillar['icon'], string> = {
    note: '♫',
    dance: '✺',
    leaf: '❦',
    people: '☼',
  };

  ngOnInit(): void {
    void this.news.load();
  }
}
