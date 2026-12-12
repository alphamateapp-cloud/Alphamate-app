import React from 'react';
import { Capacitor } from '@capacitor/core';

/**
 * Matches valid external URLs in profile bios:
 * - Full http(s):// URLs (e.g., https://whatsapp.com/channel/..., https://instagram.com/...)
 * - www. domains (e.g., www.youtube.com/...)
 * - Common bare social / channel links (whatsapp.com/channel/..., wa.me/..., t.me/..., instagram.com/..., youtube.com/..., youtu.be/..., tiktok.com/..., facebook.com/..., x.com/..., discord.gg/...)
 */
const BIO_LINK_REGEX =
  /((?:https?:\/\/|www\.)[^\s<>"'`]+|(?:whatsapp\.com\/channel\/|chat\.whatsapp\.com\/|wa\.me\/|t\.me\/|instagram\.com\/|youtube\.com\/|youtu\.be\/|tiktok\.com\/|facebook\.com\/|x\.com\/|discord\.gg\/)[^\s<>"'`]+)/gi;

const TRAILING_PUNCTUATION_REGEX = /[),.!?;:'"\]}]+$/;

/**
 * Safely normalizes and validates a user-supplied bio link.
 * Strictly allows ONLY `http:` and `https:` URLs; blocks `javascript:`, `data:`, `vbscript:`, etc.
 */
export function normalizeSafeBioUrl(raw: string): string | null {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function openExternalBioLink(href: string, event?: React.MouseEvent): void {
  if (event) {
    event.stopPropagation();
  }
  const safeHref = normalizeSafeBioUrl(href);
  if (!safeHref) return;

  try {
    // On Capacitor Android/iOS WebView, opening via an anchor or window.open with _system/_blank
    // delegates to the external browser / WhatsApp app cleanly without replacing the app WebView.
    if (Capacitor.isNativePlatform()) {
      const opened = window.open(safeHref, '_system');
      if (!opened) {
        window.open(safeHref, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    window.open(safeHref, '_blank', 'noopener,noreferrer');
  } catch {
    // Fallback to native anchor default behavior
  }
}

interface LinkedBioTextProps {
  text: string;
  className?: string;
  linkClassName?: string;
}

/**
 * Renders profile bio text with clickable, safely validated external hyperlinks.
 * Preserves whitespace/newlines and never injects raw HTML.
 */
export const LinkedBioText: React.FC<LinkedBioTextProps> = ({
  text,
  className = '',
  linkClassName = 'text-sky-400 hover:text-sky-300 underline decoration-sky-400/60 underline-offset-2 break-all cursor-pointer font-medium',
}) => {
  const rawText = String(text || '');
  if (!rawText) return null;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  const regex = new RegExp(BIO_LINK_REGEX.source, 'gi');
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = regex.exec(rawText)) !== null) {
    const start = match.index;
    const rawMatched = match[0];

    if (start > lastIndex) {
      nodes.push(
        <React.Fragment key={`txt-${keyCounter++}`}>
          {rawText.slice(lastIndex, start)}
        </React.Fragment>
      );
    }

    // Separate trailing sentence punctuation from the URL
    let urlPart = rawMatched;
    let trailingPart = '';
    const trailingMatch = urlPart.match(TRAILING_PUNCTUATION_REGEX);
    if (trailingMatch) {
      trailingPart = trailingMatch[0];
      urlPart = urlPart.slice(0, urlPart.length - trailingPart.length);
    }

    const safeHref = normalizeSafeBioUrl(urlPart);
    if (safeHref) {
      nodes.push(
        <a
          key={`lnk-${keyCounter++}`}
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.preventDefault();
            openExternalBioLink(safeHref, e);
          }}
          className={linkClassName}
          title={safeHref}
        >
          {urlPart}
        </a>
      );
    } else {
      nodes.push(
        <React.Fragment key={`raw-${keyCounter++}`}>{urlPart}</React.Fragment>
      );
    }

    if (trailingPart) {
      nodes.push(
        <React.Fragment key={`tr-${keyCounter++}`}>{trailingPart}</React.Fragment>
      );
    }

    lastIndex = start + rawMatched.length;
  }

  if (lastIndex < rawText.length) {
    nodes.push(
      <React.Fragment key={`end-${keyCounter++}`}>
        {rawText.slice(lastIndex)}
      </React.Fragment>
    );
  }

  return <span className={className}>{nodes}</span>;
};
