const COMMON_TYPOS: Record<string, string> = {
  teh: 'the',
  thier: 'their',
  recieve: 'receive',
  dont: "don't",
  cant: "can't",
  wont: "won't",
  im: "I'm",
  ive: "I've",
  id: "I'd",
  ill: "I'll",
  youre: "you're",
  hes: "he's",
  shes: "she's",
  thats: "that's",
  whats: "what's",
  didnt: "didn't",
  doesnt: "doesn't",
  isnt: "isn't",
  arent: "aren't",
  wasnt: "wasn't",
  helpp: 'help',
  helo: 'hello',
  hllo: 'hello',
  plz: 'please',
  thx: 'thanks',
  welcm: 'welcome',
  awsome: 'awesome',
  beutiful: 'beautiful',
  frend: 'friend',
  frnd: 'friend',
  sory: 'sorry',
};

/**
 * Applies lightweight real-time auto-correction when the user presses Space or submits a message,
 * while preserving @mentions and emojis untouched.
 */
export function applyChatAutoCorrect(input: string, isFinalSubmit = false): string {
  if (!input) return input;
  const shouldRun = isFinalSubmit || input.endsWith(' ');
  if (!shouldRun) return input;

  const trailingSpace = input.endsWith(' ');
  const parts = input.split(/(\s+)/);
  let changed = false;

  for (let i = 0; i < parts.length; i += 1) {
    const token = parts[i];
    if (!token || /^\s+$/.test(token) || token.startsWith('@') || /[^\x20-\x7E]/.test(token)) continue;
    // Only auto-correct finished words (not the very last word unless submitting)
    if (!isFinalSubmit && i === parts.length - 1) continue;

    const lower = token.toLowerCase();
    const replacement = COMMON_TYPOS[lower];
    if (replacement) {
      const isCapitalized = token[0] >= 'A' && token[0] <= 'Z';
      parts[i] = isCapitalized
        ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
        : replacement;
      changed = true;
    }
  }

  let out = changed ? parts.join('') : input;
  if (isFinalSubmit) {
    out = out.trim();
    if (out.length > 0 && out[0] >= 'a' && out[0] <= 'z' && !out.startsWith('@')) {
      out = out[0].toUpperCase() + out.slice(1);
    }
  } else if (trailingSpace && !out.endsWith(' ')) {
    out += ' ';
  }
  return out;
}

/**
 * Splits a chat/comment text into plain text segments and @mention segments for highlighted rendering.
 */
export function splitTextWithMentions(text: string): Array<{ text: string; isMention: boolean }> {
  if (!text) return [];
  const regex = /(@[a-zA-Z0-9_.-]{1,32})/g;
  const result: Array<{ text: string; isMention: boolean }> = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      result.push({ text: text.slice(lastIdx, match.index), isMention: false });
    }
    result.push({ text: match[0], isMention: true });
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < text.length) {
    result.push({ text: text.slice(lastIdx), isMention: false });
  }
  return result;
}
