import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PostHogProvider } from '@posthog/react';
import App from './App';
import { POSTHOG_OPTIONS, POSTHOG_TOKEN, isPostHogEnabled } from './posthog';

const root = document.getElementById('root')!;
const site = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
// The provider adds no markup of its own, so the prerendered page still hydrates as it was written.
const app = (
  <StrictMode>
    {isPostHogEnabled() ? (
      <PostHogProvider apiKey={POSTHOG_TOKEN} options={POSTHOG_OPTIONS}>
        {site}
      </PostHogProvider>
    ) : (
      site
    )}
  </StrictMode>
);

// Prerendered pages hydrate; the dev server (empty #root) renders fresh.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
