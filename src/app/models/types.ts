export interface FeedbackMatch {
  category: string;
  context: string;
  suggestion: string;
  message: string;
}

export interface FeedbackResult {
  matches: FeedbackMatch[];
  totalIssues: number;
}

export type SessionStatus =
  | 'idle'
  | 'listening'
  | 'paused'
  | 'reviewing';

export interface SessionState {
  status: SessionStatus;
  isRecording: boolean;
  startTime: number | null;
  elapsedSeconds: number;
}
