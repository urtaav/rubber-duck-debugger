import { Injectable, signal, computed } from '@angular/core';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

@Injectable({ providedIn: 'root' })
export class SpeechService {
  private recognition: any = null;

  readonly isSupported = signal(false);
  readonly isRecording = signal(false);
  readonly transcript = signal('');
  readonly error = signal<string | null>(null);
  readonly startTime = signal<number | null>(null);

  private appendCallback: ((text: string) => void) | null = null;

  constructor() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      this.isSupported.set(false);
      return;
    }
    this.isSupported.set(true);
    this.recognition = new SR();
    this.recognition.continuous = true;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';
    this.recognition.maxAlternatives = 1;

    this.recognition.onstart = () => {
      this.isRecording.set(true);
      this.startTime.set(Date.now());
      this.error.set(null);
    };

    this.recognition.onend = () => {
      this.isRecording.set(false);
      this.startTime.set(null);
    };

    this.recognition.onerror = (e: any) => {
      this.error.set(e.error || 'Recognition error');
      this.isRecording.set(false);
    };

    this.recognition.onresult = (event: any) => {
      let chunk = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          chunk += event.results[i][0].transcript + ' ';
        }
      }
      if (chunk.trim() && this.appendCallback) {
        this.appendCallback(chunk.trim());
      }
    };
  }

  onAppend(cb: (text: string) => void) {
    this.appendCallback = cb;
  }

  start() {
    if (!this.recognition || this.isRecording()) return;
    try {
      this.recognition.start();
    } catch (e) {
      this.error.set('Could not start recording');
    }
  }

  stop() {
    if (!this.recognition || !this.isRecording()) return;
    this.recognition.stop();
  }
}
