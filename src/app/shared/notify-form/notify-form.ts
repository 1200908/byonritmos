import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NOTIFY_EMAIL } from '../../core/site-data';

/** Pedido de alerta para novos eventos. Abre o cliente de email com o pedido pré-preenchido. */
@Component({
  selector: 'app-notify-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="notify">
      <div>
        <h2>Não percas o próximo evento</h2>
        <p>Deixa o teu email e avisamos quando houver novidades do Byonritmos.</p>
      </div>
      @if (enabled) {
        <form (submit)="send($event, email.value)">
          <label class="sr-only" for="notify-email">Email</label>
          <input #email id="notify-email" type="email" required placeholder="o.teu@email.pt" />
          <button type="submit">Avisem-me</button>
        </form>
        @if (sent()) {
          <p class="ok" role="status">Obrigado! Confirma o envio no teu programa de email.</p>
        }
      } @else {
        <p class="soon">Alertas por email em preparação. Entretanto, volta à Agenda.</p>
      }
    </div>
  `,
  styles: `
    .notify {
      background: var(--grad-brand);
      color: var(--c-cream);
      border-radius: 48px 22px 40px 26px / 26px 48px 22px 40px;
      padding: 2.25rem 2.5rem;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 1.5rem;
      align-items: center;
    }
    h2 {
      color: inherit;
      margin: 0 0 0.25rem;
    }
    h2::after {
      display: none;
    }
    p {
      margin: 0;
    }
    form {
      display: flex;
      gap: 0.5rem;
    }
    input {
      flex: 1;
      padding: 0.75rem 1.1rem;
      border-radius: 26px 18px 24px 16px / 18px 26px 16px 24px;
      border: 0;
      font: inherit;
    }
    button {
      border: 0;
      border-radius: 999px;
      padding: 0.75rem 1.25rem;
      background: var(--c-cream);
      color: var(--c-olive);
      font-weight: 800;
      cursor: pointer;
    }
    .ok,
    .soon {
      grid-column: 1 / -1;
      opacity: 0.9;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
    @media (max-width: 720px) {
      .notify {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class NotifyForm {
  protected readonly enabled = NOTIFY_EMAIL.length > 0;
  protected readonly sent = signal(false);

  protected send(ev: Event, email: string): void {
    ev.preventDefault();
    const subject = encodeURIComponent('Quero receber novidades do Byonritmos');
    const body = encodeURIComponent(`Olá! Avisem-me de novos eventos neste email: ${email}`);
    window.location.href = `mailto:${NOTIFY_EMAIL}?subject=${subject}&body=${body}`;
    this.sent.set(true);
  }
}
