/**
 * Live chat with a person, through tawk.to (free plan).
 *
 * The AI assistant in ChatWidget stays the first line of help. tawk.to is
 * loaded only when a visitor asks for a person, so it adds nothing to page
 * load, and its own launcher bubble stays hidden so the site shows a single
 * chat button.
 *
 * The property and widget IDs come from tawk.to: Administration -> Channels
 * -> Chat Widget -> "Direct Chat Link"
 * (https://tawk.to/chat/<PROPERTY_ID>/<WIDGET_ID>). Both are public by design.
 * To point a build at a different property, set VITE_TAWK_PROPERTY_ID and
 * VITE_TAWK_WIDGET_ID.
 */

// Defaults are the churchgeniuspro.com property (public IDs, visible in any
// tawk.to embed snippet). The VITE_ variables override them at build time.
const PROPERTY_ID = (
  (import.meta.env.VITE_TAWK_PROPERTY_ID as string | undefined) || '6b0efd667dd9653cfef96a22'
).trim();
const WIDGET_ID = ((import.meta.env.VITE_TAWK_WIDGET_ID as string | undefined) || '1k8p8rlta').trim();

export const LIVE_CHAT_ENABLED = PROPERTY_ID !== '' && WIDGET_ID !== '';

interface TawkApi {
  onLoad?: () => void;
  onChatMinimized?: () => void;
  onChatHidden?: () => void;
  hideWidget?: () => void;
  showWidget?: () => void;
  maximize?: () => void;
}

declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

let loading: Promise<TawkApi> | null = null;

function load(): Promise<TawkApi> {
  if (loading) return loading;
  loading = new Promise<TawkApi>((resolve, reject) => {
    const api: TawkApi = (window.Tawk_API = window.Tawk_API ?? {});
    window.Tawk_LoadStart = new Date();
    // Keep tawk.to's own bubble out of the way: our launcher is the only one.
    api.onLoad = () => {
      api.hideWidget?.();
      resolve(api);
    };
    api.onChatMinimized = () => api.hideWidget?.();

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('tawk.to failed to load'));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** Opens the live chat window. Rejects if tawk.to is not configured or cannot load. */
export async function openLiveChat(): Promise<void> {
  if (!LIVE_CHAT_ENABLED) throw new Error('Live chat is not configured');
  const api = await load();
  api.showWidget?.();
  api.maximize?.();
}
