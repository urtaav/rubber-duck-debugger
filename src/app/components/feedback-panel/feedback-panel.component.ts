import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackResult } from '../../models/types';

@Component({
  selector: 'app-feedback-panel',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="panel" *ngIf="visible" [@.disabled]="false">
      <header class="panel__head">
        <div class="panel__title">
          <span class="panel__kicker">Duck Notes</span>
          <h3>Silent Review</h3>
        </div>
        <button class="panel__close" (click)="close.emit()" aria-label="Close feedback">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 6l12 12M6 18L18 6"/>
          </svg>
        </button>
      </header>

      <div class="panel__body">
        <ng-container *ngIf="loading">
          <div class="loading">
            <div class="loading__spinner"></div>
            <p>The duck is silently reviewing your English…</p>
          </div>
        </ng-container>

        <ng-container *ngIf="!loading && error">
          <div class="empty">
            <p class="empty__title">Service offline</p>
            <p class="empty__sub">{{ error }} Your practice continues.</p>
          </div>
        </ng-container>

        <ng-container *ngIf="!loading && !error && result">
          <ng-container *ngIf="result.matches.length === 0; else hasIssues">
            <div class="success">
              <div class="success__mark">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
              <p class="success__title">Excellent English.</p>
              <p class="success__sub">The duck has no corrections. Your explanation reads clear and professional.</p>
            </div>
          </ng-container>

          <ng-template #hasIssues>
            <p class="panel__lead">
              The duck noted <strong>{{ result.totalIssues }}</strong>
              {{ result.totalIssues === 1 ? 'item' : 'items' }} you might polish.
              Reviewed silently — for after your debugging session.
            </p>
            <ol class="notes">
              <li class="note" *ngFor="let m of result.matches; let i = index">
                <div class="note__num">{{ pad(i + 1) }}</div>
                <div class="note__main">
                  <div class="note__cat">{{ m.category }}</div>
                  <div class="note__found">
                    <span class="note__label">Found</span>
                    <code>{{ m.context }}</code>
                  </div>
                  <div class="note__sugg" *ngIf="m.suggestion !== '—'">
                    <span class="note__label">Suggest</span>
                    <code class="note__sugg-val">{{ m.suggestion }}</code>
                  </div>
                  <p class="note__msg">{{ m.message }}</p>
                </div>
              </li>
            </ol>
          </ng-template>
        </ng-container>
      </div>
    </aside>
  `,
  styles: [`
    :host { display: block; }

    .panel {
      background: var(--paper-warm);
      border-radius: var(--r-lg);
      border: 1px solid var(--border-strong);
      box-shadow: var(--shadow-md);
      overflow: hidden;
      animation: slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .panel__head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: var(--s-5) var(--s-5) var(--s-4);
      border-bottom: 1px solid var(--border);
      background:
        linear-gradient(180deg, rgba(244, 192, 31, 0.08), transparent);
    }

    .panel__kicker {
      display: block;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: var(--amber);
      margin-bottom: var(--s-1);
    }

    .panel__title h3 {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 400;
      font-style: italic;
      letter-spacing: -0.02em;
      color: var(--ink-900);
      line-height: 1.1;
    }

    .panel__close {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: var(--ink-500);
      transition: all 0.2s ease;
    }
    .panel__close:hover {
      background: var(--ink-900);
      color: var(--paper);
    }

    .panel__body {
      padding: var(--s-5);
    }

    .panel__lead {
      font-family: var(--font-display);
      font-size: 1rem;
      color: var(--ink-700);
      margin-bottom: var(--s-5);
      line-height: 1.5;
    }
    .panel__lead strong {
      color: var(--amber);
      font-weight: 600;
    }

    /* Loading */
    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--s-3);
      padding: var(--s-7) 0;
      color: var(--ink-500);
      font-family: var(--font-mono);
      font-size: 0.85rem;
    }

    .loading__spinner {
      width: 24px;
      height: 24px;
      border: 2px solid var(--ink-200);
      border-top-color: var(--amber);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Success */
    .success {
      text-align: center;
      padding: var(--s-6) var(--s-4);
    }
    .success__mark {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--leaf);
      color: white;
      display: grid;
      place-items: center;
      margin: 0 auto var(--s-4);
      box-shadow: 0 8px 16px -4px rgba(95, 165, 100, 0.4);
    }
    .success__title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-style: italic;
      color: var(--ink-900);
      margin-bottom: var(--s-2);
    }
    .success__sub {
      color: var(--ink-500);
      font-size: 0.9rem;
    }

    /* Empty */
    .empty {
      text-align: center;
      padding: var(--s-6) var(--s-4);
    }
    .empty__title {
      font-family: var(--font-display);
      font-size: 1.2rem;
      color: var(--ink-700);
      margin-bottom: var(--s-2);
    }
    .empty__sub {
      color: var(--ink-500);
      font-size: 0.9rem;
    }

    /* Notes list */
    .notes {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: var(--s-4);
    }

    .note {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: var(--s-4);
      padding: var(--s-4);
      background: rgba(255, 255, 255, 0.5);
      border: 1px solid var(--border);
      border-radius: var(--r-md);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .note:hover {
      transform: translateX(2px);
      box-shadow: var(--shadow-sm);
    }

    .note__num {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--ink-400);
      font-variant-numeric: tabular-nums;
      padding-top: 2px;
    }

    .note__cat {
      display: inline-block;
      font-family: var(--font-mono);
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--amber);
      padding: 2px 8px;
      background: rgba(217, 119, 6, 0.1);
      border-radius: 999px;
      margin-bottom: var(--s-3);
    }

    .note__found, .note__sugg {
      display: flex;
      align-items: baseline;
      gap: var(--s-2);
      margin-bottom: var(--s-2);
      font-size: 0.85rem;
      flex-wrap: wrap;
    }

    .note__label {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--ink-400);
      flex-shrink: 0;
      width: 60px;
    }

    code {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      padding: 2px 6px;
      background: var(--ink-900);
      color: var(--ink-100);
      border-radius: 4px;
    }

    .note__sugg-val {
      background: var(--leaf) !important;
      color: white !important;
    }

    .note__msg {
      margin-top: var(--s-2);
      font-size: 0.8rem;
      color: var(--ink-500);
      font-style: italic;
      line-height: 1.5;
    }
  `]
})
export class FeedbackPanelComponent {
  @Input() visible = false;
  @Input() loading = false;
  @Input() result: FeedbackResult | null = null;
  @Input() error: string | null = null;
  @Output() close = new EventEmitter<void>();

  pad(n: number): string {
    return n.toString().padStart(2, '0');
  }
}
