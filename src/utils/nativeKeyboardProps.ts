import type React from 'react';

/**
 * Standard HTML attributes that tell Android WebView (Chromium), Gboard,
 * Samsung Keyboard, SwiftKey, and iOS Keyboard to expose full native keyboard
 * features: Voice-to-Text dictation mic, Auto-Correction, Word Suggestions,
 * Spellcheck, and automatic LTR/RTL direction (English + Urdu/Arabic).
 */
export const NATIVE_CHAT_INPUT_PROPS = {
  type: 'text' as const,
  inputMode: 'text' as const,
  enterKeyHint: 'send' as const,
  autoComplete: 'on' as const,
  autoCorrect: 'on' as const,
  autoCapitalize: 'sentences' as const,
  spellCheck: true,
  dir: 'auto' as const,
};

/**
 * Prevents premature form submission when the device IME or Voice Typing engine
 * is still composing text (e.g., Urdu/Arabic ligatures or Gboard dictation).
 */
export function preventSubmitWhileComposing(
  e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
): void {
  const nativeEvt = e.nativeEvent as KeyboardEvent & { keyCode?: number };
  if (e.key === 'Enter' && (nativeEvt.isComposing || nativeEvt.keyCode === 229)) {
    e.preventDefault();
  }
}
