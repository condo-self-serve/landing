// PostHog on the marketing site: which pages are read and which buttons are
// pressed. Client only; the prerendered HTML never touches it.
//
// It keeps nothing in the visitor's browser (no cookie, no local storage), so
// the site still sets no statistics cookies and needs no consent banner. The
// price is that a returning visitor is counted as a new one.

import type { PostHogConfig } from 'posthog-js';

export const POSTHOG_TOKEN = (import.meta.env.VITE_POSTHOG_PROJECT_TOKEN as string | undefined) || '';
const POSTHOG_HOST = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://n.condoclar.eu';

/** Off without a project token and on a developer's machine. */
export function isPostHogEnabled(): boolean {
  if (typeof window === 'undefined' || !POSTHOG_TOKEN) return false;
  const host = window.location.hostname;
  return !(host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local'));
}

export const POSTHOG_OPTIONS: Partial<PostHogConfig> = {
  api_host: POSTHOG_HOST,
  // Events go through our own address; PostHog's own site is still where its links and toolbar point.
  ui_host: 'https://eu.posthog.com',
  defaults: '2026-08-30',
  persistence: 'memory',
  person_profiles: 'identified_only',
  // The demo form asks for a name and an email address: never record what is typed.
  session_recording: { maskAllInputs: true },
};
