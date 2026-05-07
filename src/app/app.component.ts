import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  effect,
  ViewChild,
  OnInit,
  OnDestroy,
  untracked,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DuckHeroComponent } from './components/duck-hero/duck-hero.component';
import { StatusBarComponent } from './components/status-bar/status-bar.component';
import { ExplanationEditorComponent } from './components/explanation-editor/explanation-editor.component';
import { FeedbackPanelComponent } from './components/feedback-panel/feedback-panel.component';
import { SpeechService } from './services/speech.service';
import { FeedbackService } from './services/feedback.service';
import { StorageService } from './services/storage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    DuckHeroComponent,
    StatusBarComponent,
    ExplanationEditorComponent,
    FeedbackPanelComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy {
  private speech = inject(SpeechService);
  feedback = inject(FeedbackService);
  private storage = inject(StorageService);

  @ViewChild(ExplanationEditorComponent) editor!: ExplanationEditorComponent;

  readonly text = signal('');
  readonly elapsedSeconds = signal(0);
  readonly showFeedback = signal(false);
  readonly copied = signal(false);

  private timerId: any = null;

  // Expose speech state
  readonly isRecording = this.speech.isRecording;
  readonly isSupported = this.speech.isSupported;

  readonly statusMode = computed<'idle' | 'recording' | 'reviewing' | 'unsupported'>(() => {
    if (!this.isSupported()) return 'unsupported';
    if (this.isRecording()) return 'recording';
    if (this.feedback.loading() || this.showFeedback()) return 'reviewing';
    return 'idle';
  });

  readonly charCount = computed(() => this.text().length);
  readonly wordCount = computed(() => {
    const t = this.text().trim();
    return t ? t.split(/\s+/).length : 0;
  });

  readonly hasText = computed(() => this.text().trim().length > 0);

  constructor() {
    // Persist text changes
    effect(() => {
      this.storage.save(this.text());
    });

    // Speech recognition: append to editor when transcript arrives
    this.speech.onAppend((transcript) => {
      if (this.editor) {
        this.editor.appendSpeech(transcript);
      } else {
        this.text.update(v => (v ? v + '\n' : '') + transcript + ' ');
      }
    });

    // Track elapsed time during recording
   effect((onCleanup) => {
      const recording = this.isRecording();
      const start = this.speech.startTime();

      if (recording && start) {
        // Reset immediately — wrapped in untracked() so the write is
        // not flagged as a reactive write inside the effect.
        untracked(() => this.elapsedSeconds.set(0));

        const id = setInterval(() => {
          // setInterval callback runs asynchronously, outside the effect
          // execution stack, so this set() is fine on its own.
          this.elapsedSeconds.set(Math.floor((Date.now() - start) / 1000));
        }, 250);

        onCleanup(() => clearInterval(id));
      } else {
        untracked(() => this.elapsedSeconds.set(0));
      }
    });
  }

  ngOnInit(): void {
    const saved = this.storage.load();
    if (saved) this.text.set(saved);
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
    this.speech.stop();
  }

  onTextChange(v: string) {
    this.text.set(v);
  }

  toggleRecording() {
    if (this.isRecording()) this.speech.stop();
    else this.speech.start();
  }

  async copy() {
    if (!this.hasText()) return;
    try {
      await navigator.clipboard.writeText(this.text());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch { /* no-op */ }
  }

  reset() {
    if (this.isRecording()) this.speech.stop();
    this.text.set('');
    this.storage.clear();
    this.feedback.clear();
    this.showFeedback.set(false);
  }

  async requestFeedback() {
    if (!this.hasText()) return;
    this.showFeedback.set(true);
    await this.feedback.analyze(this.text());
  }

  closeFeedback() {
    this.showFeedback.set(false);
  }
}
