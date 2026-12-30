import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BYONRITMOS_LOGO_URL, MILESTONES } from '../../core/site-data';
import { NewsService } from '../../core/news.service';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-about',
  imports: [PageHeader, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  protected readonly logoUrl = BYONRITMOS_LOGO_URL;
  protected readonly milestones = [...MILESTONES].reverse();
  protected readonly news = inject(NewsService);

  protected readonly activities = [
    {
      icon: '♫',
      title: 'Festival Byonritmos',
      text: 'O evento mais conhecido da associação, com várias edições desde pelo menos 2011: concertos, dança, oficinas e atividades paralelas.',
    },
    {
      icon: '⛺',
      title: 'Acampamentos',
      text: 'Encontros de um ou mais dias na natureza, com atividades em grupo e inscrição prévia.',
    },
    {
      icon: '❀',
      title: 'Oficinas e sustentabilidade',
      text: 'Oficinas criativas e sensibilização ambiental, como a iniciativa “Missão Sustentável”, em Loivos do Monte (2025).',
    },
    {
      icon: '☺',
      title: 'Comunidade',
      text: 'Participação em iniciativas locais, como a Semana da Juventude de Baião (2024), com performances artísticas e culturais.',
    },
  ];

  ngOnInit(): void {
    void this.news.load();
  }

  /** Scroll suave para a secção sem alterar a rota. */
  protected go(ev: Event, id: string): void {
    ev.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
