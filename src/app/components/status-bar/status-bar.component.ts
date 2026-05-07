import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-bar',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="status" [attr.data-mode]="mode">
      <div class="status__indicator">
        <span class="dot" [class.dot--live]="mode === 'recording'"></span>
        <span class="dot__label">{{ statusLabel() }}</span>
      </div>

      <div class="status__meta">
        <span class="meta__item" *ngIf="mode === 'recording'">
          <span class="meta__key">REC</span>
          <span class="meta__val">{{ formatTime(elapsed) }}</span>
        </span>
        <span class="meta__item">
          <span class="meta__key">CHARS</span>
          <span class="meta__val">{{ charCount }}</span>
        </span>
        <span class="meta__item">
          <span class="meta__key">WORDS</span>
          <span class="meta__val">{{ wordCount }}</span>
        </span>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }

    .status {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--s-4);
      padding: var(--s-3) var(--s-4);
      background: var(--ink-900);
      color: var(--ink-100);
      border-radius: var(--r-md);
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.04em;
      border: 1px solid rgba(255, 255, 255, 0.04);
      box-shadow: var(--shadow-sm);
    }

    .status__indicator {
      display: flex;
      align-items: center;
      gap: var(--s-3);
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--ink-400);
      box-shadow: 0 0 0 0 transparent;
      transition: background 0.3s ease, box-shadow 0.3s ease;
      flex-shrink: 0;
    }

    .dot--live {
      background: var(--pulse);
      box-shadow: 0 0 0 4px rgba(255, 59, 92, 0.2);
      animation: livePulse 1.4s ease-in-out infinite;
    }

    @keyframes livePulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255, 59, 92, 0.4); }
      50%      { box-shadow: 0 0 0 6px rgba(255, 59, 92, 0); }
    }

    .dot__label {
      text-transform: uppercase;
      color: var(--ink-200);
    }

    .status__meta {
      display: flex;
      align-items: center;
      gap: var(--s-4);
    }

    .meta__item {
      display: inline-flex;
      align-items: baseline;
      gap: var(--s-2);
    }

    .meta__key {
      color: var(--ink-400);
      font-size: 0.65rem;
      text-transform: uppercase;
    }

    .meta__val {
      color: var(--duck-yellow);
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }

    @media (max-width: 600px) {
      .status { flex-direction: column; align-items: flex-start; }
      .status__meta { width: 100%; justify-content: space-between; }
    }
  `]
})
export class StatusBarComponent {
  @Input() mode: 'idle' | 'recording' | 'reviewing' | 'unsupported' = 'idle';
  @Input() elapsed = 0;
  @Input() charCount = 0;
  @Input() wordCount = 0;

  statusLabel(): string {
    switch (this.mode) {
      case 'recording': return 'Listening · the duck observes';
      case 'reviewing': return 'Reviewing your English';
      case 'unsupported': return 'Speech disabled · keyboard only';
      default: return 'Ready · the duck is silent';
    }
  }

  formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }
}
