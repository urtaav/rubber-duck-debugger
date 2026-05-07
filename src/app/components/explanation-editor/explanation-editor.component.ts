import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-explanation-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="editor" [class.editor--recording]="recording">
      <header class="editor__head">
        <div class="editor__title">
          <span class="editor__dot editor__dot--r"></span>
          <span class="editor__dot editor__dot--y"></span>
          <span class="editor__dot editor__dot--g"></span>
          <span class="editor__filename">explanation.md</span>
        </div>
        <div class="editor__lang">en-US</div>
      </header>

      <div class="editor__body">
        <textarea
          #ta
          [ngModel]="value"
          (ngModelChange)="onInput($event)"
          [placeholder]="placeholderText"
          spellcheck="false"
          aria-label="Bug explanation"
        ></textarea>
      </div>

      <footer class="editor__foot">
        <span class="foot__hint">
          <kbd>Tab</kbd> indent · explain as if to a colleague
        </span>
      </footer>
    </div>
  `,
  styles: [`
    :host { display: block; }

    .editor {
      background: var(--ink-900);
      border-radius: var(--r-lg);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--ink-700);
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }

    .editor--recording {
      border-color: var(--pulse);
      box-shadow:
        0 0 0 1px var(--pulse),
        0 24px 48px -12px rgba(255, 59, 92, 0.25);
    }

    .editor__head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--s-3) var(--s-4);
      background: linear-gradient(180deg, #1c1916, #14110f);
      border-bottom: 1px solid var(--ink-700);
    }

    .editor__title {
      display: flex;
      align-items: center;
      gap: var(--s-2);
    }

    .editor__dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
    }
    .editor__dot--r { background: #ff5f56; }
    .editor__dot--y { background: #ffbd2e; }
    .editor__dot--g { background: #27c93f; }

    .editor__filename {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--ink-200);
      margin-left: var(--s-3);
      letter-spacing: 0.02em;
    }

    .editor__lang {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--ink-400);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 2px 8px;
      border: 1px solid var(--ink-600);
      border-radius: 999px;
    }

    .editor__body {
      position: relative;
      background:
        linear-gradient(transparent 0, transparent 1.6em, rgba(124, 92, 255, 0.025) 1.6em, rgba(124, 92, 255, 0.025) calc(1.6em + 1px), transparent calc(1.6em + 1px)) 0 0 / 100% 1.6em,
        var(--ink-900);
    }

    textarea {
      width: 100%;
      min-height: 320px;
      background: transparent;
      border: none;
      outline: none;
      color: var(--ink-100);
      font-family: var(--font-mono);
      font-size: 0.9rem;
      line-height: 1.6em;
      padding: var(--s-5) var(--s-5);
      resize: vertical;
      caret-color: var(--duck-yellow);
    }

    textarea::placeholder {
      color: var(--ink-500);
      font-family: var(--font-mono);
      font-style: italic;
      line-height: 1.6em;
    }

    textarea::selection {
      background: rgba(244, 192, 31, 0.25);
      color: var(--paper);
    }

    .editor__foot {
      padding: var(--s-2) var(--s-4);
      background: #14110f;
      border-top: 1px solid var(--ink-700);
      display: flex;
      justify-content: flex-end;
    }

    .foot__hint {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--ink-400);
    }

    kbd {
      display: inline-block;
      padding: 1px 5px;
      font-family: var(--font-mono);
      font-size: 0.65rem;
      color: var(--ink-200);
      background: var(--ink-700);
      border: 1px solid var(--ink-600);
      border-bottom-width: 2px;
      border-radius: 4px;
      margin: 0 2px;
    }
  `]
})
export class ExplanationEditorComponent implements AfterViewInit {
  @Input() value = '';
  @Input() recording = false;
  @Output() valueChange = new EventEmitter<string>();
  @ViewChild('ta') textareaRef!: ElementRef<HTMLTextAreaElement>;

  placeholderText = `Explain your bug in English. Be as detailed as you would be with a colleague.

EXAMPLE
───────
My React component uses useState to store a user object.
When I call setUser with new data, the component re-renders
but the old data flashes on screen for a frame before
updating. I expect immediate replacement. I've tried...

Speak naturally. The duck does not interrupt.`;

  ngAfterViewInit(): void {
    // Tab key inserts spaces instead of changing focus
    this.textareaRef.nativeElement.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const ta = this.textareaRef.nativeElement;
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        ta.value = ta.value.substring(0, start) + '  ' + ta.value.substring(end);
        ta.selectionStart = ta.selectionEnd = start + 2;
        this.valueChange.emit(ta.value);
      }
    });
  }

  onInput(v: string) {
    this.valueChange.emit(v);
  }

  appendSpeech(transcript: string) {
    const current = this.textareaRef.nativeElement.value;
    const prefix = current && !current.endsWith('\n') ? '\n' : '';
    const next = current + prefix + transcript + ' ';
    this.textareaRef.nativeElement.value = next;
    this.textareaRef.nativeElement.scrollTop = this.textareaRef.nativeElement.scrollHeight;
    this.valueChange.emit(next);
  }
}
