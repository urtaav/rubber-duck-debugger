import { Injectable, signal } from '@angular/core';
import { FeedbackMatch, FeedbackResult } from '../models/types';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  readonly loading = signal(false);
  readonly result = signal<FeedbackResult | null>(null);
  readonly error = signal<string | null>(null);

  async analyze(text: string): Promise<void> {
    if (!text.trim()) {
      this.result.set({ matches: [], totalIssues: 0 });
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          text,
          language: 'en-US',
          enabledOnly: 'false',
          level: 'picky',
        }),
      });

      if (!response.ok) {
        throw new Error('Service unavailable');
      }

      const data = await response.json();
      const matches: FeedbackMatch[] = (data.matches || [])
        .slice(0, 12)
        .map((m: any) => ({
          category: m.rule?.category?.name || 'Style',
          context: m.context.text.substring(
            m.context.offset,
            m.context.offset + m.context.length
          ),
          suggestion: m.replacements?.[0]?.value || '—',
          message: m.message || 'Consider rephrasing for clarity.',
        }));

      this.result.set({
        matches,
        totalIssues: data.matches?.length || 0,
      });
    } catch (e) {
      this.error.set(
        'Could not reach the grammar service. The duck is offline.'
      );
      this.result.set(null);
    } finally {
      this.loading.set(false);
    }
  }

  clear() {
    this.result.set(null);
    this.error.set(null);
  }
}
